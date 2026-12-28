# The fixed +3 Type II variant and its genuine log-rough neighboring gate

R44. This audits the actual analytic reduction of [#011 §05](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex) at the pinned official 0364b3e revision, leaving the source ordinary slots, group weights, parity and all source geometry unchanged. The separate §03 audit confirms that the [shifted-correlation theorem](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/03-shifted.tex) accepts any nonzero fixed-log-power integer shift, including 3k, and the required fixed-log-power endpoint characters. On this stated source theorem, the §05 Type II variant for mn=2u+3 is proved below. It is not an assertion that the original printed Theorem 1.1, its Type I local factors or its extraction have already been proved for +3; those are separately assigned audits. Twin-prime infinitude remains unproved.

## 1. Exact variant statement and the first part of §05

Use the original Type II hypotheses of §05: UV~x, x^b_*<=U,V<=x^(1-b_*), actual intervals, bounded coefficients |alpha_m|,|beta_n|<=L^C, alpha supported on P^-(m)>W, W=exp(sqrt L), and alpha's actual interval-restricted character/Mellin discrepancy at arbitrarily prescribed fixed-log-power moduli and frequencies (the required exponent chosen in the original parameter order). Use the entire original weight A(u)Psi(u/x), no new subset of ordinary or group labels. We prove the same estimate for

    sum_(mn=2u+3) alpha_m beta_n A(u)Psi(u/x) = O(x L^-D_*).       (1)

The bounds on the actual intervals, fixed weight geometry, and cutoff are exactly those of the source theorem.

* Source §05 lines 43--84: decompose A=A_0(1-E)/2 and use the same sign epsilon=1 or E at both endpoints. Leave the designated prime p in its original Q_{j**} slot. The large-group-part tail proof is unchanged: the >W factor part of 2u+3, just like that of 2u+1, has O(L/log W) prime factors counted with multiplicity and at most exp(O(sqrt L)) rough divisors. The actual group harmonic tail and u~x are unchanged. This proves the same arbitrarily log-small exclusion without changing the weight.
* Lines 85--149: the auxiliary smooth allocation with E=U L^-K0 depends only on u and its labelled ordinary slots. Its availability inequality, next-band capacity, residual invariant, e-range E L^-C_s<=e<=E, and compactly supported complementary transition functions are exactly unchanged.
* Lines 150--241: all transition/size Fourier phases and their total variation L^C_f, tails of arbitrarily fixed log precision, coefficient bounds and group-part identities before Cauchy use only the actual divisor decomposition u=eh. Replace the constraint by mn=2eh+3 in the separated expression. The total absolute arithmetic mass is still bounded by L^{O(1)} sum_(v~x) tau(v), so every Fourier error estimate remains valid. In particular one has separated terms

    B' = sum_(e,n) a_e(e) beta_n sum_(m:mn=2eh+3) alpha_m a_h(h),

with

    a_h(h)=h^{i rho} epsilon(h) W_1(h) H(h_*),
    H(t)=sum_(p r=t) 1_(p in Q_{j**}) p^{i sigma} c_r.

The original prime bands and group prime sets are all above 3 (indeed above fixed large log powers). Consequently 3 does not divide any e on the actual a_e support or any h on the actual a_h support. This fact is essential for one extra restriction after Cauchy.

## 2. Cauchy and exact +3 determinant, including the necessary 3-unit restriction

Use the source's nonnegative majorants eta_e,eta_n and the same Cauchy enlargement, but **retain 3 not dividing e** in the positive quadratic after enlarging the e support. This retains every genuine e and can only decrease the encompassing upper quadratic relative to dropping it. The n-support and original e coefficient may otherwise be enlarged exactly as in the source. Thus

    |B'|^2 << E V L^C_p N,
    N = sum_(e,n,3 not dividing e) eta_e(e/E) eta_n(n/V)
                    |sum_(m:mn=2eh+3) alpha_m a_h(h)|^2.

The diagonal calculation now uses v=mn and e|(v-3)/2. Its bound is L^C sum_(v~x) tau(v) tau(v-3)^3 << x L^C, by the exact same fixed divisor moments (v-3 is positive and of comparable height). The exponent remains independent of K0. Fix K0 by the original diagonal inequality with the necessary fixed overall precision.

For the off-diagonal, suppose

    mn=2eh+3,       m'n=2eh'+3.

Because 3 does not divide e and n is odd, gcd(n,2e)=1: any common prime divides 3, and 3 is not a divisor of e. Hence the original subtraction argument yields a unique nonzero integer k with

    m'-m=2 e k,     h'-h=k n,     z=m'h,     z+3k=m h'.           (2)

The last equation follows by substituting the first two: m h'-m'h=k(mn-2eh)=3k. Its range is still 0<|k|<<L^(K0+C_s).

Conversely take positive factorizations z=m'h, z+3k=m h', with actual endpoint m,m' rough, and impose

    m' == m mod 2|k|,       m' not == m mod 6|k|.                (3)

Then set e=(m'-m)/(2k)>0 on the pulled-back cutoff support. Condition (3) is precisely integrality of e and 3 not dividing e, for either sign of k, even when 3 divides k. The determinant identity gives

    m(h'-h)=k(2eh+3).

Because the actual m is Wrough and k has fixed-log-power height, gcd(m,k)=1. Thus n=(2eh+3)/m is an integer, positive on the appropriate cutoff, and h'-h=kn. The second original equation follows exactly. Every reconstructed variable is unique. Since the actual h is a product of allowed ordinary/group primes, 3 does not divide h; then n is also a unit mod 3 in the reconstructed tuple. The enlargement has not accidentally inserted a spurious n divisible by 3 component. The endpoint m,m' are odd and units modulo both 2|k| and 6|k|. Accordingly (3) is represented by the difference of two normalized character measures,

    1/phi(2|k|) sum_(chi mod 2|k|) chi(m) bar chi(m')
      - 1/phi(6|k|) sum_(chi mod 6|k|) chi(m) bar chi(m').

The total coefficient mass is at most 2, and the conductors are fixed-log-power as before. This is the only additional arithmetic mask needed in the unconditioned +3 determinant reduction. Omitting the 3-unit condition after Cauchy and then using the old gcd(n,2e)=1 assertion would be invalid.

## 3. Original cutoff separation, true shift 3k, and correlation theorem

Keep the source dyadic z partition. Its sizes and count are unchanged, z~Ux/e, Z=x L^{O(1)}, and all retained shifts are o(Z). With the source logarithmic coordinates t_1=log(m/U), t_2=log(m'/U), t_3=log(z/Z), the exact pulled-back formulas are now

    e/E = U/(2kE) (exp(t_2)-exp(t_1)),
    n/V = Z/(kUV) exp(t_3)(exp(-t_1)-exp(-t_2))
                         + 3/(UV) exp(-t_1).

Only the fixed coefficient in the final term has changed. On the same compact coordinate boxes their derivatives obey exactly the same fixed-log-power bounds. The source smooth positive support, buffers, Fourier separation and tail orders therefore apply without altering the order of parameter choices. The crude absolute correlation estimate uses sum tau(z)^2 tau(z+3k)^2 at comparable heights, so fixed divisor moments again control the discarded Fourier tails. In particular the post-Cauchy character mass 2 is harmless.

For one retained character and Fourier term, define the original invariant endpoint cores

    F_0(v)=sum_(m p r=v_*) alpha_m chi(m)
                  m^{i(rho-xi_2)} 1_(p in Q_{j**}) p^(-i sigma) bar c_r,
    G_0(v)=sum_(m p r=v_*) alpha_m chi(m)
                  m^{i(xi_1+rho)} 1_(p in Q_{j**}) p^(-i sigma) bar c_r.

The actual group prime parts have exactly the same identities because no group prime divides m or m'. Namely z_*=m'h_*, (z+3k)_*=m h'_*, and W_1,epsilon at z,z+3k are exactly those at h,h'. Using h=z/m', h'=(z+3k)/m, direct expansion gives the actual separated correlation

    sum_z psi_Z(z/Z) z^{i(rho+xi_3)} (z+3k)^(-i rho)
             bar F_0(z) G_0(z+3k)
             W_1(z) W_1(z+3k) epsilon(z) epsilon(z+3k).

All coefficients, phases and sign choices are those of the source endpoint theorem. The shift is the genuine integer K=3k, not k, and is nonzero and bounded by a fixed log power. The separately audited §03 theorem has this arbitrary fixed-log-power shift hypothesis; all group primes exceed its absolute value for sufficiently large x. In particular no new factor of 3 has been inserted into a group label, and no new graph-shift comparison is required. Replace psi_Z by (z/Z)^1 psi_Z in the source harmonic-to-ordinary normalization, so the source theorem bounds this by Z L^-D0 for arbitrary specified fixed D0, after the original discrepancy exponent selection. The remaining sums over k,Z, characters and Fourier variables have the identical fixed log-power costs. This proves (1) in the same parameter order: first fixed geometry, accuracy and coefficients, then K0, then post-Cauchy bounds and D0, lastly the needed discrepancy exponent B. Nothing in this verification invokes the power-modulus determinant variants of later research rounds.

## 4. Unit classes, the true neighboring pin, and discrepancy order

Let N=2u+3 be the new prime form and P=2u+1=N-2 the neighboring rough-tested form; these names are distinct from the Type II factors m,n. Let Q=6M as in the cyclic-class task, with the actual prescribed N unit class r, r mod M neither 2 nor 3. For any fixed A_0 and any exceptional arithmetic mask requiring a unit class N=c mod q, q<=L^A_0, use before Cauchy the exact normalized character expansion

    1_(mn=c mod q) = 1/phi(q) sum_(omega mod q)
                           bar omega(c) omega(m) omega(n).

This twists the original restricted alpha and beta by separate characters. The former's discrepancy now concerns products of a test character and omega, of conductor at most q times the original modulus bound. Request a sufficiently larger original discrepancy exponent (after A_0 is fixed) to cover that fixed-log-power product and the prescribed error. The latter remains bounded. Therefore the just-proved +3 Type II estimate is uniform in these unit classes with the enlarged, correctly ordered discrepancy assumption. This requires no new §03 periodic mask, and no exact class condition has to be reimposed after expanding the positive Cauchy quadratic; it was already enforced in the original signed expression by the character projection.

In particular let d be squarefree, (d,Q)=1, d<=L^A_0, and require d|P. This is the unit class N=2 mod d, since d is odd. Combined with N=r mod Q it gives one unit class modulo Qd, and the same twist applies. This is precisely the neighboring sieve pin. A single congruence pin therefore costs no polynomial-modulus comparison. The issue is summing enough such pins to represent the whole neighboring logarithmic roughness indicator.

## 5. The whole logarithmic rough gate: fixed-relative approximation by only log-power pins

We give a separate elementary relative-error lemma for the full candidate, which is useful in combining a pinwise extraction/model comparison with the neighboring log-rough test. It is not an estimate for arbitrary signed Type II coefficients.

Fix w=L^C_w, and set I_w(P)=1 if no prime ell<=w divides P. On the fixed N class, P is automatically coprime to Q (N mod 6 is 1; N mod M is not 2), so restrict the sieve primes to ell<=w with ell not dividing Q. Let W_N denote either the unweighted true prime indicator of N, or a bounded nonnegative positive-model envelope supported on N rough up to a sufficiently small fixed positive power of x. The latter has the same upper-sieve density O(1/L); if a different model normalization is used, this density and its prefactor must be adjusted accordingly. Work with the original full nonnegative candidate A(u)Psi(u/x) (a bounded cutoff; for upper error we take its sup). The source mass satisfies X_A~x H_Q H_P/L up to geometry constants.

Partition the sieve primes into geometrically shrinking logarithmic blocks with log w_j=2^(-j) log w until a fixed bottom range, and the finite bottom block. Their reciprocal masses are uniformly bounded by an absolute constant. Set K_j=K+j and r_j=2K_j+1. In each block use its elementary Bonferroni upper U_j (through degree 2K_j) and lower L_j (through degree r_j). Thus, pointwise at the actual integer P,

    0<=I_j<=U_j,     L_j<=I_j,
    G_j=U_j-L_j=sum_(d squarefree, r_j block primes) 1_(d|P).

Use the following single upper and lower polynomials, without any separate assumptions on the block tests:

    P^+ = product_j U_j,
    P^- = product_j U_j - sum_j G_j product_(i!=j) U_i.

Then P^-<=I_w<=P^+. Indeed telescope the difference of the two products and use U_j-I_j<=G_j. Their errors admit the pointwise positive gap-set bound

    max(P^+-I_w, I_w-P^-)
          <= sum_(S nonempty) |S| product_(j in S) G_j
                                      product_(i not in S) I_i.       (4)

This follows by expanding U_i<=I_i+G_i, with |S| possible distinguished gap blocks. All pins in P^+,P^- and the gap bound have squarefree support and satisfy

    log d <= sum_j r_j log w_j = O_K(log w).

The bottom block gives no difficulty because it is finite. Thus d<=L^A with fixed A after choosing K and C_w. The polynomials themselves have coefficient magnitude at most one: in P^- each additional term with one degree-r_j block and all other upper-degree blocks has a unique distinguished block; the ordinary product term has none. The number of possible pins is at most L^A. These facts are what allow a two-sided fixed-log-precision Type II or extraction comparison to be summed over the polynomials.

We next bound the actual full candidate's positive gap error. Fix a gap set S and one genuine pin product d in its expansion. In the exact positive factorial-normalized ordinary-slot representation of A_0 fix every actual ordinary prime except one designated slot in the highest fixed positive-power band, and the entire actual group-supported integer R with its nonnegative W_1(R) weight. Denote their product by V_0, so u=V_0 q with the remaining designated q a true prime. The true q range lies in its band and has a containing interval of size comparable to x/V_0 at a fixed positive-power height. Drop only the nonnegative parity projection of A for this upper bound. If a row exists, (d,V_0)=1 since d|P=2V_0 q+1. The fixed class N=r mod Q and d|P give a reduced q class modulo Qd: q==-1/(2V_0) mod d is a unit, and q=(r-3)/(2V_0) mod M is a unit by r not 3. The mod 2,3 class is fixed as well. All V_0 primes exceed the fixed Q primes for large x. The free progression interval of q has a containing length O(x/(V_0 Qd)), power-large because d is only a fixed log power.

On this one real progression sieve q true prime and N=2V_0 q+3 true prime (or the stated positive fixed-power rough envelope), and impose the exact roughness of P=2V_0 q+1 at the primes in the unselected blocks of S. Use a fixed positive-power sieve cutoff y smaller than the free interval exponent and both prime heights for the first two forms. All neighboring log-rough primes are below y for large x. For ell outside 2,3,M,d,V_0 the actual values q,P,N have pairwise distinct forbidden roots whenever these are tested, by the nonzero offsets 1,2,3. The ordinary elementary upper sieve of dimension at most three applies uniformly, with no sieve independence assumption. Omitting primes dividing V_0 costs 1+o(1), uniformly, since all its primes exceed the source large log-power minimum and its size is polynomial. At primes dividing d one may omit the q and N conditions for an upper bound, paying F(d)=prod_(ell|d)(1+C_1/ell) with an absolute fixed C_1. The finitely many primes of Q contribute their exact class cost; Q/phi(Q) is bounded independently of the sufficiently large fixed M. Thus the actual q count on that pin and the unselected rough blocks is

    << [x/(V_0 d phi(Q) L^2)] F(d)
                         prod_(ell in unselected blocks) (1-1/ell).

The constants depend on fixed geometry and positive envelope parameters, not on M or the gap blocks. One may see the prime upper sieve denominator directly by the ordinary expectation-of-log-modulus bound for at most three roots per prime; its rounding is power-small on the true free interval. This is the same elementary upper-sieve use as in the full-candidate cyclic-omission note.

Sum the remaining actual ordinary slots and the complete group integer with their exact reciprocal weights from 1/V_0. This yields H_Q H_P divided by the harmonic mass of the chosen designated ordinary slot, which is a bounded positive constant. Impossible pins may be extended only in this nonnegative sum. Hence the actual weighted gap-pin bound is

    << X_A/(phi(Q) L) * F(d)/d
                         prod_(ell in unselected blocks) (1-1/ell).   (5)

This counts the whole source weight, not a carrier with only finitely many actual slots.

Compare the product in (5) with V_w^Q=prod_(ell<=w,ell not dividing Q)(1-1/ell). Each omitted gap block costs only a bounded factor because its reciprocal mass is bounded. The harmonic sum of F(d)/d for r_j distinct pins in that same block is <= C_2^r_j/r_j! by the labelled product bound, with C_2 fixed. Enlarge C_2 to include the bounded missing-block factor if desired. The positive sum in (4) is therefore bounded by

    sum_(S nonempty) |S| product_(j in S) b_j
                  <= exp(sum_j b_j) sum_j b_j,
    b_j = C_3^r_j/r_j!.

This tends to zero uniformly in the number of blocks as K tends to infinity, since r_j grows linearly. Consequently, for any desired fixed eta>0 choose K sufficiently large (then the fixed pin-height exponent A), obtaining

    sum_(fixed N class) A(u)Psi(u/x) W_N
                          |P^+-I_w| or |P^--I_w|
           << eta X_A V_w^Q/(phi(Q) L).                            (6)

After multiplying by the normalizer of Lambda_w(P), the right side is O(eta X_A/(phi(Q)L)): its reciprocal Mertens product cancels V_w^Q, leaving only the bounded factor from Q. Here no approximation of the full parity-selecting weight was made in the actual pin sum; its parity factor was dropped only for the positive upper error estimate. If W_N is instead a *normalized* log-rough model of density O(1) without the fixed-power rough sieve on N, the analogous estimate has to be stated at its larger corresponding positive-envelope scale, not the displayed prime scale.

In particular if an actual-vs-positive-model comparison on the full candidate is known for **both directions** (or a two-sided main) on all the unit classes N=r mod Q, d|P with these d<=L^A, and has error O(x L^-B) with B sufficiently large after A, then summing the polynomial (bounded coefficients and pin count <=L^A) and using (6) transfers that comparison through the true gate Lambda_w(P) with arbitrarily small fixed relative error at the prime natural scale. The same omission envelope must hold for the positive model being compared. A collection of pinwise lower bounds alone cannot evaluate the signed lower polynomial, and arbitrary signed proxy coefficients do not automatically satisfy the positive error envelope. This lemma deliberately separates that issue from the proved Type II unit-class variant (1).

**Status.** The actual +3 determinant, required 3-unit mask, both endpoint cores, derivative bounds and source shift theorem reduce the entire §05 Type II estimate to the existing shifted-correlation theorem with the original parameter order. Fixed unit classes including all log-power neighboring pins fit by pre-Cauchy character twists. A fixed-relative full neighboring rough gate uses only such pins, with its positive omission error controlled on the whole source candidate. The separate Type I/congruence and extraction/model-main theorems for N=2u+3, including their required uniform pin precision and final signed positivity, remain to be checked; this note does not promote a Type II lemma into a prime or twin-prime theorem.
