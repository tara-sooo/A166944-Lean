# A parity countermeasure matching the actual local inputs of the fixed R124 ledger

This is an obstruction to a specified class of analytic comparisons, not an assertion about the genuine shifted primes. It is useful here because it matches **both** kinds of arithmetic moment actually used in R121--R124: the ordinary joint CRT moments of two small-divisor sieves, and the distribution of the divisor tests on one side when the opposite source is an actual prime-product weight. The R124 coefficients, signs, exponents and physical dyad lengths are unchanged. The new measure does not impose the exact additive equality y=m+2; that missing global information is essential.

Write L=log x, Pi_2=prod_(p>2)(1-1/(p-1)^2), H=Pi_2 x/L, M=H/L. Fix I=[x/2,x-2], I'=I+2, and use odd integers m in I, y in I'. Let lambda denote the completely multiplicative Liouville function (not a sieve coefficient) and put

    w(n)=prod_(p|n, p>2) (p-1)/(p-2),    K=1/Pi_2.

Define the nonnegative finite measure

    C_x(m,y)=(4 Pi_2/x) w(m)w(y)
               (1-lambda(m)lambda(y)) 1_(gcd(m,y)=1).       (1)

We also use its transpose on the reverse orientation. The pair coordinates are independently chosen odd integers of the indicated dyads, not necessarily shifted by two; every prime factor and every arithmetic function of each coordinate is their genuine deterministic value. All weights are nonnegative, and no redefinition of a prime or semiprime occurs.

## 1. Uniform weighted integer divisor laws

We record elementary estimates sufficient to prove all the stated moment assertions. For odd n, write

    w(n)=sum_(a|n) c(a),    c(a)=mu(a)^2 prod_(p|a) 1/(p-2)

on odd squarefree a. For each fixed 0<theta<1, sum c(a)/a^(1-theta)<infinity, and sum_(a<=T)c(a)<<log^C(2T) by its Euler product and Mertens. Also w(n)<<log^C(2n). The sum of odd Liouville values through X is O_A(X/log^A X) for every fixed A: use lambda=mu*1_square, restrict to odd factors, split the square variable at X^1/4 and apply the ordinary prime number theorem's Mertens error to the smaller square factors. Restricting the Mertens sum to odd arguments is justified by convolution with powers of two and a geometric tail. No prime-pair input is needed.

For an odd divisor d<=x^(1-eps), with eps>0 fixed, and any subinterval J of either dyad, expand w(dk)=w(d) sum_(a|k,(a,d)=1)c(a). For the unsigned estimate the count of odd k multiples of a gives the mean, and for its signed counterpart use lambda(dk)=lambda(d)lambda(k). Split a at sqrt(x/d); the tail is power-small relative to x/d by the preceding convergent weighted series, and the small-a errors in the signed sum are arbitrary log-small by the odd Liouville mean. Both estimates are uniform in J, by differences of prefix bounds. Thus

    sum_(m in J odd, d|m) w(m)
         = |J|/(2 Pi_2 phi(d)) + O_(A,eps)(x/(d L^A)),
    sum_(m in J odd, d|m) lambda(m)w(m)
         = O_(A,eps)(x/(d L^A)).                            (2)

The unsigned coefficient follows directly from

    prod_(p>2)(1+c(p)/p)=prod_(p>2)(p-1)^2/[p(p-2)]=K,
    w(d)/(d prod_(p|d)(1+c(p)/p))=1/phi(d).

The possible w(d) log losses and divisor-bound multipliers can be absorbed in any requested log precision. In particular all errors below may be summed against any fixed divisor power, since sum_(d<=x)tau(d)^C/d<<_C L^C' for some fixed C'.

## 2. The one-sided laws against actual prime-product sources

Fix eta>0. Take any actual rough y in I' with P^-(y)>x^eta; it has a bounded number of true prime factors and w(y)=1+O_eta(x^-eta). If gcd(d,y)>1 the gcd mask in (1) makes the d moment exactly zero. Otherwise the additional exclusions remove multiples of dp for some p|y. The raw positive count with w(m)<<L^C bounds the lost mass by O_eta(x/(d x^eta) L^C): if dp>x there are no multiples in the dyad, otherwise use O(x/(dp)). A Liouville sign does not increase this upper.

Using (2), for every odd d<=x^(1-eps),

    sum_(m in J odd,d|m) C_x(m,y)
       = 1_(gcd(d,y)=1) (2|J|/x)/phi(d)
           + O_(A,eta,eps)(1/(d L^A)).                    (3)

The same formula holds with the coordinates interchanged. The actual finite ranges I,I' have length x/2+O(1). In particular for any weight G(y) supported on these actual rough integers with |G(y)|<=L^C, summing (3) over its true values gives

    sum_(m in I,d|m,y in I') C_x(m,y)G(y)
      = 1/phi(d) sum_(y in I',gcd(y,d)=1) G(y)
           + O_(A,eta,eps)(x/(d L^A)).                    (4)

Endpoint rounding from the constant difference in dyad length is included. The errors in (4) remain O_N(x/L^N) after summing all d<=x^(1-eps) with a fixed divisor/log-power multiplicity. Uniformity for J in (3) permits slow log weights by partial summation. In this initial independent-dyad model it does NOT reproduce the physical joint subinterval condition y-2 in J: its J factor is only the separate interval length. A matched-block refinement in section 7 removes that defect at arbitrary log precision. This is substantially more than the square-root divisor range used in R121.

For R124 the sources P and A, and the nonnegative factor-box weights used for the shifted estimates, are actual fixed-power-rough true prime products. Formula (4) gives their same principal divisor sums, including nonunit subtraction. It is also valid for restricting to an arbitrary selected set of actual prime pins in those products. This is a property of the countermeasure; it does not claim that the physical adjacent-integer distribution is valid beyond its proved range. The model does not assert that its individual y lies in the residue class ±2 modulo d when d|m; it reproduces the aggregate divisor moment of that physical residue test.

## 3. The ordinary two-sided CRT data

For odd d,e<=x^(1-eps), if gcd(d,e)>1 the moment under (1) vanishes. This agrees with the two distinct odd-prime roots for actual offset two. For coprime d,e we claim

    sum_(d|m,e|y) C_x(m,y)
       = x/(4 d e) + O_(A,eps)(x/(d e L^A)).               (5)

Thus the model even matches the two-dimensional ordinary divisor moments, not just the prime-conditioned one-sided ones.

Expand the gcd mask with the ordinary Mobius sum over c|gcd(m,y), c odd squarefree. For c<=x^kappa with 0<kappa<eps/2, the two individual moduli [d,c] and [e,c] are <=x^(1-eps/2), so apply (2). The term weighted by lambda(m)lambda(y) has negligible mean, while the unsigned main is exact to arbitrary log precision. Since

    1/([d,c][e,c]) = gcd(c,de)/(de c^2)

for coprime d,e, the errors after summing c are bounded by x/(de L^A) after the normalization in (1); the positive factor sum of gcd(c,de)/c^2 is at most a fixed log power. For the omitted c>x^kappa the raw divisor counts (zero if modulus>x, otherwise O(x/modulus)) and w<<L^C bound their entire contribution by x L^C/(de) times

    sum_(c>x^kappa squarefree) gcd(c,de)/c^2
     <= x^(-kappa/4) prod_(p|de)(1+p^(-3/4))
                           prod_(p not dividing de)(1+p^(-7/4))
     = x^(-kappa/4+o(1)).

For the last estimate split p<=L and p>L, use the integer sum of p^(-3/4) at the first cutoff, and the O(L) possible distinct primes of de in the remainder, to give exponent o(L). The same tail argument is valid for the omitted main. This justifies the complete Euler product calculation with no uncontrolled relative error.

At an odd prime p put w_p=(p-1)/(p-2). Under the unweighted independent odd-integer local law, the ordinary p-divisibility probability is 1/p; after multiplying each coordinate by w_p on its positive-valuation event and forbidding both at once, the local total unnormalized mass is

    (1-1/p)^2 + 2 w_p (1/p)(1-1/p)
       = (p-1)^2/[p(p-2)] = K_p.

In this normalized local law the probability that m has valuation >=j (j>=1) is exactly

    w_p p^(-j)(1-1/p)/K_p = p^(-j),

and similarly for y. Simultaneous positive valuations are forbidden. The full local normalization product is K. This proves that the unnormalized main for the unsigned gcd-mask sum is |I||I'| K/(4 d e). Multiplying by 4 Pi_2/x gives (5); the lambda product term has already been paid by (2). For separate subintervals the initial independent-dyad calculation gives a product of their lengths, not the physical intersection length. Only the full-dyad assertion is made in (5); section 7 gives a model with the correct physical intersection main.

Equation (5) applies in particular to every joint small-divisor CRT comparison below the modulus budget in R124 product-cut.md and bounds.md. Its errors can be summed with any fixed divisor powers in both indices. The actual physical CRT main on the half-dyad is x/(4de) for coprime odd d,e, with a rounding error O(1) when treated literally; equation (5) reproduces that main, which is the datum used after the allowed aggregate rounding step. This does not claim to reproduce the individual rounding when de exceeds x.

Consequently the nonnegative upper sieves whose model evaluations use only these CRT data are valid also on (1), with exactly the same local factors and precision. The same holds for one-sided sieves against true prime-product source weights using (4). All of the finite prime-factor identities and inequalities for B,Z,Y,X and the R124 pinned marks are pointwise identities of a single coordinate with the genuine P/A partner test; they remain valid under a nonnegative measure on these coordinates. In particular the two measures have the same available *types of moment input* for the R124 pin-credit, small-prime and tail arguments. This assertion does not include any additional analytic information which uses the exact physical additive relation beyond those evaluated moments.

## 4. The prime and semiprime atom test

In (1) both the prime-prime and semiprime-semiprime weighted contributions vanish identically:

    Q_PP(C_x)=0,    Q_AA(C_x)=0.                            (6)

Indeed two true primes have lambda=-1 on each side; two squarefree semiprimes have lambda=+1 on each side. All opposite parity weights are nonnegative. Mixed prime-semiprime contributions are allowed and have ordinary mass O(x/L^2) (both actual prime-product populations have O(x/L) mass and w=1+o(1) on these sources). Thus (1) is not empty on the positive Chen-type mixed population. For example restricting the smaller semiprime prime above x^(3/11) still gives ordinary positive mass of order x/L for that source, whence genuine prime-semiprime pairs of the model have weight of order M. These are not actual shifted pairs.

For an explicit comparison with the exact R124 signed sum, put U(m)=sum_(d ell k=m,d>x^.48,ell>x^.01) mu(d)Lambda(ell) as in R120. The ordinary Vaughan identity and its Type-I proof in R119/R120 use the d,ell divisor moments only at d ell<=x^.49 and the log-weighted short sums. Equations (3)--(4) are exactly those inputs. Therefore in each orientation

    sum C_x(m,y) (Lambda(m)-U(m)) F(y)
                      = 2 Pi_2 sum_y F(y) + o(H),

where F=A-P and the same actual bare ordinary sums occur. The proof's unit correction is already present in (4) and has the same power-small bound. Prime-power exceptions and large-largest-factor exceptional terms are negligible here as well: the raw positive row weight after summing over the opposite P/A source is O(L^C) by (1) and the ordinary mass bound, and R120's raw exceptional count saves a fixed power.

On individual true prime and semiprime coordinates, the exact Vaughan matching U=-A log m (semiprimes), U=0 (prime), holds as in R120. Pair the two orientations. Unlike the physical mixed pairs the independently chosen m,y may differ in their logs by a bounded constant; the total mismatch is O(x/L^2)=o(H), since only mixed prime-semiprime rows participate and they have that total weight. No stronger cancellation is required. It follows that the literal R120/R124 residual R on (1) has

    R(C_x)/H = 2(1-log(33/16))+o(1) = .552162321546...+o(1).

Equivalently the ledger relation Q_PP/H=beta+(Q_AA-R)/H+o(1) is exactly compatible with this zero-prime-pair model. All subsequent W,W',W'' corrections retain the same single-coordinate factor formulas and the moment cancellation input (4). The extra favorable credit on I_0 proved in the companion note does not contradict (6): in this measure it must be balanced by the outside terms. There is no freedom to impose an independent negative outside error without additional information.

## 5. Precise limitation

The construction proves a limitation on any argument that uses only the above ordinary joint CRT moments, the conditional rough true-source divisor moments, and the exact single-coordinate factors and dyad-scale bounds, including arbitrary strengthened local upper and lower sieve polynomials evaluated solely through those moments. Such an argument would also hold for (1), and cannot conclude positive Q_PP on the natural scale. The model preserves real primes and all factor-count signs, not the physical relation between their two locations.

It is NOT a counterexample to a theorem about actual adjacent integers, not a refutation of the true R124 target, and not a proof that stronger analytic techniques using m-y=±2 cannot succeed. An argument that makes additional use of the exact shift, for example a genuinely signed high-factor transfer not determined by these moments, is outside the obstruction. Also this is an asymptotic countermeasure, not a claim to reproduce all individual finite physical examples or every actual residue identity. The proof here is elementary analytic number theory and probability on finite positive measures. No Lean verification of the analytic assertions is claimed.

## 6. A localized countermeasure which also has vanishing global parity average

The preceding opposite-parity countermeasure has a simple avoidable defect: its global lambda(m)lambda(y) average is -1. A global parity average, although unrelated to the sparse prime-conditioned comparison needed above, can therefore distinguish it. This defect can be removed while preserving the stated divisor moments and absence of the prime atom.

Set z=log x and

    f_x(n)=lambda(n) 1_(P^-(n)>z),     n odd.

Replace the factor 1-lambda(m)lambda(y) in (1) by 1-f_x(m)f_x(y), and denote this new nonnegative measure by C_x^*. Write C_x^0 for the base measure with that factor replaced by 1. We claim that all formulas (3)--(6) hold for C_x^* with exactly the same leading terms, including the asymptotic R/H in §4; and furthermore

    sum C_x^*(m,y) lambda(m)lambda(y) = o(x).                (7)

Thus even adding a vanishing full-interval parity average to the local-divisor comparison does not force positive twin mass.

To prove the new signed input, for each requested precision A choose an even R proportional to log log x, with sufficiently large fixed constant. For n odd approximate the indicator of avoiding all primes <=z by its even truncated Mobius inclusion-exclusion over their squarefree subsets of size at most R. The absolute approximation gap is bounded pointwise by the nonnegative sum of all subsets of size R+1 that divide n (the adjacent odd truncation). This Bonferroni statement holds for all integers, irrespective of repeated primes. All these moduli have size <=z^(R+1)=exp(O_A((log log x)^2))=x^o(1).

For a fixed odd d<=x^(1-eps), if it shares a prime <=z the signed rough sum on its multiples vanishes exactly. Otherwise the moduli for the polynomial and positive gap are products d a and are within the range of (2), with eps/2 in place of eps. Applying its lambda weighted estimate term by term cancels the polynomial up to O_B(x/(d L^B)) for any fixed B: the reciprocal subset sum is bounded by prod_(p<=z)(1+1/p)<<log z. Apply the unsigned counterpart of (2) to the positive gap. Its principal head, in units x/phi(d), is at most

    (sum_(3<=p<=z) 1/(p-1))^(R+1)/(R+1)!
        <= (log log z + O(1))^(R+1)/(R+1)!,

which is smaller than every required inverse power of L after choosing R as above. (Here log log z=log log log x.) Errors again sum with a reciprocal log-power weight. We have proved the uniform signed estimate

    sum_(m in J odd, d|m) w(m) f_x(m)
        = O_(A,eps)(x/(d L^A)).                           (8)

This is a real moving-cutoff consequence of the ordinary Liouville mean, not an assumed signed pair estimate.

In §2 use (8) for the conditional signed correction: every fixed-power-rough source y satisfies f_x(y)=lambda(y) for all sufficiently large x. In §3 the gcd expansion still uses both variants of (2), with (8) in place of the displayed signed line; their raw absolute tails are unchanged. This proves the same moments. The same holds for the weighted prime-product source estimates against rough actual m and for their transpose. True prime and A-supported semiprime coordinates are automatically zrough, so both Q_PP and Q_AA vanish for C_x^* just as before. The Type-I and pointwise comparison in §4 only uses the moments already verified, so R/H has the same limit.

The base measure C_x^0 has total normalized lambda-product sum o(x) by the very same gcd expansion in §3 using the signed line of (2) on both sides. The change C_x^*-C_x^0 is supported on the zrough x zrough pairs, with absolute value <=C_x^0 there. On such an integer w(n)<=exp(O(L/(z log z)))=1+o(1), since there are at most L/log z prime factors. The number of odd zrough integers in the half-dyad is O(x/log z): apply the same finite Bonferroni upper just described and the elementary divisor count, taking R large enough that the factorial omission is o(1/log z). Thus

    sum |C_x^*-C_x^0| << (1/x) (x/log z)^2
                      = O(x/(log log x)^2)=o(x).

This proves (7). In particular a condition controlling only parity on a full-density integer population would not diagnose this localized variant.

There is an explicit finer diagnostic. For any nonnegative row weight G(m) supported on m with P^-(m)>x^delta (the R124 delta suffices), and the genuine prime partner P(y), C_x^* has

    sum C_x^* G(m)P(y) (1-lambda(m)) = 0;

for the true A partner the corresponding identity is

    sum C_x^* G(m)A(y) (1+lambda(m)) = 0.

These are exact because f_x=lambda on these two fixed-power-rough coordinates. A positive physical lower on either indicated opposite-to-model parity mass, at the scale needed for the R124 ledger and with G supported on the same residual support, would measure additional information not contained in the moment data proved above. A global cancellation on all integers, or merely counting more local divisor incidences, does not by itself supply such a lower. Even such a parity distinction alone need not imply a positive twin mass: it would exclude the specific countermeasure and must still be converted into a favorable inequality for the actual signed R124 sum. The localization makes that distinction precise without overstating what the obstruction proves.

## 7. Matched blocks: preserving the physical subinterval main terms

The independent-dyad version has another avoidable defect: it gives the wrong main for an arbitrary intersection of subintervals. One can remove that defect without approaching the exact additive equality.

Partition I into consecutive integer blocks J of lengths comparable to

    ell=x exp(-L^(1/4)),

choosing the lengths as equal as possible so that no tiny last block is needed. Partition I' into their matching translates J+2. Replace C_x^0 and C_x^* by zero on pairs in different matching blocks. On the same matching block use exactly their earlier formula with normalization 2 Pi_2/|J| instead of 4 Pi_2/x. In this section one may choose any fixed a in (0,1) and set z=exp(L^a), f_x=lambda 1_(P^->z) in C_x^*; the original choice z=log x also works.

We give the precision needed to justify this stronger version. In (2) the unsigned divisor estimate has a relative fixed-power error before any normalization, by the convergent c(e)/e tail and the elementary count of multiples. The classical zero-free-region Mertens estimate O(X exp(-c sqrt(log X))) gives the same form for the odd Liouville sum by the square convolution used there. Applying the same split of the c(e) convolution gives error O_(eps)(x/d exp(-c_eps sqrt L)) in the signed line of (2), uniformly for differences of prefixes in the full original dyad. Dividing by the shorter block scale |J|/d only loses exp(O(L^(1/4))), hence both lines of (2) hold on these blocks at relative arbitrary log precision, with error O_A(|J|/(d L^A)) and the actual block length in the main. This uses only the classical prime number theorem with its zero-free-region error, not a short-interval prime-pair assertion.

The proof of (8) works for z=exp(L^a), a<1: use a fixed sufficiently large coefficient in R=C_A log log x; the sum of small-prime reciprocal weights is O(log log x), the factorial tail gives any prescribed inverse log power, and the Bonferroni support has height exp(O_A(L^a log log x))=x^o(1). The individual moduli stay within x^(1-eps/2). The unsigned estimate for these block lengths is relative, so the positive omission gap is also relative to the block. The expanded signed errors use its relative weighted Liouville estimate (or the stronger exponential one). Thus (8) holds on every matching block at relative arbitrary log precision. This also proves the ordinary rough upper O(|J|/log z) uniformly on these blocks by unweighted Bonferroni; all raw rounding is x^o(1), negligible against the chosen almost-full block lengths.

For (3), when gcd(d,y)=1, the removal of primes shared with fixed-power-rough y may have raw cost x/(d p) rather than |J|/(d p); the ratio x/|J|=exp(O(L^(1/4))) is harmless against p>x^eta. The block-normalized conditional source law is therefore 1/phi(d) on its entire matching block, up to arbitrary-log error relative to 1/d. For (5) the same c-tail and local Euler product proof applies: use the relative short-block estimates on c<=x^kappa. In the omitted large-c tail, the raw count x/[d,c] may cost x/|J| at each of the two coordinates. The fixed-power tail saving still pays these two subpower factors. The resulting joint divisor main on one block is |J|/(2de), with error O_A(|J|/(de L^A)) if gcd(d,e)=1, and exactly zero otherwise. The total mass of the entire matched-block measure is x/4+o(x).

Here are the exact strengthened interval assertions. Let J1 be any subinterval of I, J2 any subinterval of I', and G any rough true-source weight as in (4). Sum the whole matching blocks that are contained in J1 and whose translate lies in J2. Only O(1) blocks meet the interval boundaries. In the one-sided bound, their full absolute mass with d pin and bounded G is O(ell L^C/d), negligible to any prescribed log power relative to x/d. In the two-sided bound use the full nonnegative block moment O(ell/(de)), negligible similarly. It follows that

    sum_(m in J1,d|m,y in J2) C_x^*(m,y) G(y)
      = 1/phi(d) sum_(y in J2, y-2 in J1, (d,y)=1) G(y)
         + O_A(x/(d L^A)),

and, for coprime odd d,e,

    sum_(m in J1,d|m,y in J2,e|y) C_x^*(m,y)
      = |J1 intersect (J2-2)|/(2de) + O_A(x/(de L^A)).

The same sums with a common odd divisor on both sides vanish; the conditional unit case is exact for each y. The assertions are uniform with the earlier fixed exponent slack and after divisor-bounded aggregation, and also hold for the unperturbed C_x^0. They are the physical interval *main terms*, not the previous separable product-of-lengths expressions. They permit sharp moving endpoints and slow log weights at the precision used in the fixed ledger. In particular, the R124 Type-I comparison and the zero-main short-mark sums have their same interval input. Prime and semiprime coordinates are still genuine; the signs in R124 remain exact; Q_PP=Q_AA=0. Mixed-row log discrepancies are now O(ell/x) per row, negligible even with raw log weights.

This refinement retains the obstruction's fundamental limitation: pairs need not have y=m+2, only |y-m-2|=O(ell). Nothing is claimed for exact simultaneous arithmetic that uses that missing equality beyond the proved moment data.

## 8. The actual currently available parity test and its scale boundary

There is a genuine distinction measurable on the physical integers with a subpower rough cutoff, which also explains why the countermeasure should localize its modification at a sufficiently high cutoff.

Use Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1, Theorem 2 (primary HTML lines 55--60, https://arxiv.org/html/2612.15815v1). For any fixed 0<a<1/2, take z=exp(L^a) and f_x=lambda 1_(P^->z) on all integers. Fix eta>0 with 2a<1-eta. The function is multiplicative, unit-disc valued, and equals -1 on every prime above exp(L^(1-eta)). Both functions in the theorem may be this f_x; their cutoff is allowed to depend on x with that fixed margin. The forms are n,n+2, of nonzero determinant. Subtract the theorem at the two dyad endpoints, using the identical x-dependent f_x (its prime agreement still holds with slack there), to obtain on the physical pairs

    sum_(n in I) f_x(n) f_x(n+2) = O(x L^(-1+eta))
                                 = o(x L^(-2a)).           (9)

On the same actual integer pairs, the number with both coordinates zrough is asymptotic to a positive constant times x/(log z)^2. To see this directly, use the two-root sieve (one parity root at 2 and two distinct roots at every odd prime <=z). With R=C log log x and C sufficiently large, even/odd Bonferroni truncations have omission error bounded by the factorial tail for sum_(p<=z) 2/p=O(log log x), negligible relative to (log z)^(-2). Their largest modulus and total number of rounding terms are exp(O(L^a log log x))=x^o(1). Mertens and the convergent two-root singular product give the positive stated main. Therefore (9) implies that within this exact physical rough cohort, the same-parity part and the opposite-parity part each have asymptotically half the mass. By contrast the matched-block localized countermeasure has zero same-parity mass on that cohort for its corresponding z. This is an actual analytic statistic distinguishing the two. It is not on the fixed-power-rough R124 cohort and does not give the missing prime-atom sign.

Now take instead any fixed 1/2<a<1, and the same localized matched-block construction at z=exp(L^a). Section 7 still proves the divisor-moment assertions, and all fixed-power-rough source signs are still killed on the same-parity combination. The difference from its positive unperturbed countermeasure C_x^0 satisfies

    sum |C_x^*-C_x^0| = O(x/ (log z)^2) = O(x L^(-2a)).

This follows by the blockwise ordinary rough upper above, w=1+o(1) on the support and the normalization 1/|J|. It is finer than the absolute error x L^(-1+eta) in Hughes Theorem 2. In particular no bounded two-coordinate product test has a change in this model comparison exceeding that total variation. If one coordinate is restricted to true primes and weighted by log p, its per-block prime count is O(|J|/L) by the classical Brun--Titchmarsh upper on the long interval. Thus the change in ANY bounded test on the other coordinate at that prime-weighted scale is

    O(x/log z)=O(x L^(-a)),

finer than Hughes Theorem 3's absolute error O(x L^(-1/2+eta)) (primary lines 63--67). Both inequalities use fixed a>1/2 and eta>0. They do NOT assert that the unperturbed model satisfies all conclusions of Hughes for arbitrary multiplicative functions, nor that every possible signed test at the actual sparse prime scale is exhausted. Rather they quantify why the available absolute error alone cannot distinguish this sparse parity modification even if the common base term were supplied. The true fixed-power rough target z=x^delta is still farther from (9): the source functions there do not have Theorem 2's required agreement above a fixed subpower, and the prime-weighted natural scale is x/L, below Theorem 3's error.

The exact new classical information of (9) is useful on subpower rough integer pairs. It does not distinguish at the needed fixed-power, actual prime-conditioned R124 scale. That requires a new relative signed comparison or an independent favorable mass in the same residual, such as the rigorously quantified (but smaller) contribution in the companion prime-credit note.

## 9. The prime-conditioned parity test in the source and the growing Omega law

Hughes Corollary 10 (same primary, lines 118--120 and proof lines 456--459) gives a stronger real diagnostic than (9) in the same subpower range. For fixed a<1/2, take z=exp(L^a) and choose fixed eta>0 with a<1/2-2eta. On actual prime parents p with p+2 zrough and squarefree, the two Mobius signs occur at the same frequency with relative saving. The proof supplies the signed prefix error O(pi(x)L^(-1/2+eta)); subtract prefixes with the same z, which still satisfies the range at x/2 by fixed slack. The ordinary fundamental lemma on this physical half-dyad, with prime AP distribution, gives total mass asymp x/(L log z), and the squareful deletion is negligible, by the same estimates used in that corollary. Consequently the true prime-conditioned cohort itself has both Mobius signs with positive mass on that scale, while our model at that z excludes one sign. This is an external, actually relevant signed result, but its cutoff is not R124's fixed-power roughness.

The smaller-majorant Theorem 7 in the same source does not automatically extend it to z=exp(L^a), a>1/2, or to fixed-power z. With the moving majorant F=1_(P^->z), its required interval lower (1.1) fails for every fixed positive delta with E0 fixed, by taking the interval from 2 to z: the left side is zero and delta log(log z/log 2) tends to infinity. Setting delta=0 is legal but gives error of order x L^(-a+eta) in the log-weighted shifted-prime sum, not a smaller relative error than its rough main x L^(-a). This is the concrete theorem hypothesis, not just a general parity warning.

For clarity one can also check the growing Omega local law of Hughes Corollary 11, lines 132--138. The unperturbed *matched-block* model C_x^0 gives exactly its leading coefficient, and the sparse modification C_x^* does not alter that leading coefficient on its stated range k/(log log x) in a fixed compact subset of (0,3). Here is the verification; it makes no claim for k bounded.

For each m the sum of C_x^0 over the true prime y in its block is (1+o(1)) 2 Pi_2 w(m)/L, uniformly in the block and in m. Indeed the usual zero-free-region prime number theorem is relative on our almost-full block length, w(y)=1+O(1/x), and a true prime y in the dyad can divide m for at most one such prime value. The gcd deletion thus costs only O(1/ell) relative to the normalized row on average, which is negligible compared to 1/L. Summing over actual odd m with Omega(m)=k uses the ordinary Dirichlet series

    sum_(m odd) w(m) u^Omega(m) m^(-s)
       = zeta(s)^u D(s,u),

with Euler factor for p>2 equal to (1-u p^-s)^(-1)(1+(w_p-1)u p^-s) before division by zeta(s)^u. For any fixed compact disk |u|<=R<3, its analytic multiplier D has the absolutely convergent Dirichlet-series bound on some line sigma0<1 required in Hughes Lemma 20 (lines 438--455): take sigma0>max(1/2, log R/log 3), keep the factor at 2 separately, and use w_p-1=O(1/p). This follows directly by expanding the Euler factors; after dividing the linear zeta term the remaining first-degree terms are O_R(p^(-1-sigma0)) and all further ones O_R(p^(-2sigma0)). Thus the stated ordinary Selberg--Delange coefficient lemma applies, with the same compact range and with uniform parameters. At s=1 its multiplier after the prime-row factor 2 Pi_2 is exactly

    2 Pi_2 D(1,u)
       = 2^(1-u) prod_(p>2) (1-u/p)^(-1)(1-1/p)^u
                                      (1-(1-u)/(p-1)^2),

the Hughes function in Corollary 11. The equality uses (1-1/(p-1)^2)(1+u/[p(p-2)])=1-(1-u)/(p-1)^2. Prefix subtraction to the half-dyad preserves the leading term since the logarithmic and loglog parameters change by o(1) uniformly at k=O(log log x). Hence C_x^0 has the Corollary 11 leading Omega coefficient with dyad normalization.

Now z=exp(L^a), fixed 0<a<1, and k of the stated growing order. The modification affects only zrough m. Each such integer with Omega=k admits the unique representation obtained by removing one occurrence of its largest prime; the largest factor is >=(x/2)^(1/k). For each fixed remaining multiset product b the ordinary prime upper bound for the removed factor is O(k x/(b L)). The remaining reciprocal multiset sum of degree k-1 is bounded by

    (A_z+(k-1)/z)^(k-1)/(k-1)!,
    A_z=sum_(z<p<=x) 1/p = (1-a) log log x + O(1).

For this bound expand the reciprocal Euler generating function: its power sums of degree j are at most A_z/z^(j-1), so its positive coefficients are bounded by those of (1-t/z)^(-z A_z). This gives the displayed inequality, retaining all repeated prime factors. Consequently

    # {m in I: P^-(m)>z, Omega(m)=k}
       << k x/L * ((1-a) log log x)^(k-1)/(k-1)!,

with constants uniform on the fixed compact growing k range. The ordinary correction replacing A_z+O(k/z) by (1-a) log log x is a bounded multiplicative factor there. The absolute perturbation in the true-prime-partner model is at most O(1/L) times this count, by w(m)=1+o(1) for rough m and the per-block prime upper. Relative to the leading local Omega mass, this is at most O(k (1-a)^(k-1)), tending to zero uniformly on any fixed compact k/(log log x) range away from zero.

Thus these particular stronger true analytical inputs have sharply delineated leverage: the sub-square-root rough parity information distinguishes the lower-cutoff model on a genuinely prime-conditioned cohort; the growing local Omega law itself is compatible even with the higher-cutoff localized countermeasure, which still has no twin atom. This uses only the stated Corollary 11 range, not a fictitious uniformity down to Omega=1. None of these facts supplies the fixed-power conditioned signed inequality required in the R124 ledger.
