# Actual Collatz pushforward energy of the prime-child kernel, and localized covariance gaps

This connects the short actual Collatz prime-child certificate (R105), the genuine log-share prime-history operator (R83), and the covariance gap of R55 by a new arithmetic estimate of **collisions between two distinct actual prime children**. The resulting actual pushforward is approximately isometric in its averaged column energy. This estimate does not assume the size, positivity, finiteness, or residue distribution of the true twin set. It gives a quantitative joint energy/covariance readout, not an independent positive lower for that readout. The exact sixteen-translation identity alone would give no such estimate of child-child collisions.

We use the elementary long dyad prime upper theorem/Brun–Titchmarsh and ordinary prime counting. For the unshifted growing-time version we use the already established R86–R87 compatible Collatz chart and its two-form upper-sieve bound for the exceptional twin cylinders, as in R105. The conditional covariance statements use exactly the existing paper inputs of R55 (notably its Hughes marked-divisor transfer), with an additional fixed periodic restriction whose use is checked below. No new Lean audit of these analytic estimates is claimed. The four-step identity and short-meeting exclusion themselves are the separately Lean-verified R105 result.

## 1. Genuine column normalization and an independently small collision energy

For every actual prime p>3 write e(p)=+1 if p=1 mod6, -1 if p=5 mod6, and D(p)=p-2e(p). Its actual child law is

    pi_p(q)=v_q(D(p)) log q/log D(p),    sum_q pi_p(q)=1,

over the genuine prime divisors q>3 of D(p). In Hilbert notation this is the column P e_p of the exact prime kernel of R83; it samples the logarithmic prime mass, not the count of literal children. Put P_X={p prime:X<p<=2X}, N=|P_X|, L=log X, and use the uniform prime expectation E_X.

For the actual accelerated Collatz map T(n)=n/2 if even, (3n+1)/2 if odd, let

    C_h e_v=e_{T^h(v)},    C_{h,t} e_v=e_{T^h(v+t)}

as maps on individual genuine integer labels (t a fixed nonnegative integer). They need not be contractions on the whole unweighted Hilbert space. Only their finite columns and Hilbert-Schmidt energies on an indicated genuine prime dyad are used. Define the nonnegative distinct-child collision term

    K_{h,t}(p)=sum_{q != r} pi_p(q) pi_p(r)
                             1_{T^h(q+t)=T^h(r+t)}.           (1)

All these overlapping labels are distinct true prime divisors of the same D(p). Then

    E_X K_{h,0} << h²/L² + L exp(-c h)                           (2)

for h=floor(L^gamma), any fixed 0<gamma<1, with a suitable absolute c>0. Also for the fixed sixteen translations 0<=t<=15 and h=4,

    E_X K_{4,t} << L^(-2)                                      (3)

with a uniform fixed constant. In fact the proof handles any separately fixed h,t with constants depending on them. Neither estimate invokes any lower or upper on the number of endpoints other than the general prime counting used to normalize E_X.

### Large linked children

For every actual h-step word,

    2^h T^h(v)=3^a v+B,  0<=a<=h, 0<=B<=3^h-2^h,

as in R105. Thus a collision between q+t and r+t gives one of at most 4^h actual word-pair affine relations

    3^a q-3^b r=C,   |C|<=C_t 3^h.                            (4)

For t=0 we may use absolute C_t. We only enlarge the sets of real labels when counting all integer solutions of these relations. Choose Y=exp(C0 h) with C0 sufficiently large, say C0=10; it is subpower when h=L^gamma. On a solution with max(q,r)>Y, both q,r exceed Y/(2*3^h) for large X. For either orientation, one variable determines the other uniquely and r>=q/(2*3^h) in this range, by (4); take C0 large enough for the bounded term to be absorbed. Consequently for a fixed word pair the sum of 1/(qr) over all such actual distinct prime pairs is <= O(9^h/Y), even summing all integers in the free coordinate. Over the word pairs it is O(36^h/Y).

For actual p with q,r distinct divisors of D(p), qr<=2X+2. Counting integer multiples in D(p)=p±2, and N asymp X/L, gives

    Pr_X(qr|D(p)) << L/(qr).                                  (5)

The additive rounding term is absorbed because qr<=2X+2; no assertion of prime distribution at large qr is needed. Since each pi_p(q)pi_p(r)<=1, the total expected contribution of these large collisions is <=O(L 36^h/Y)=O(L exp(-c h)). The bound includes collisions of a very large child with a smaller child; (4) forces the latter above the prescribed Y/(2*3^h). Multiplicities in D(p) do not affect this upper.

### Genuine small-child logarithmic second moment

Put S_Y(p)=sum_{q<=Y} v_q(D(p)) log q. We show

    E_X (S_Y(p)/log D(p))² << (log Y)²/L² + L/Y,              (6)

for the above Y, and also for any polynomial-logarithmic Y going to infinity. This is an arithmetic estimate for the original shifted prime roots. To prove it, first discard rows possessing some prime power q^a|D(p) with q<=Y and q^a>Y². For each such q its first power above Y² already divides D(p), and must be <=2X+2 if it occurs. The raw multiple estimate as in (5) bounds the union probability by O(L sum_{q<=Y}1/Y²)=O(L/Y). On all rows S_Y(p)<=log D(p), so this is also a bound on the normalized squared lost contribution.

Expand S_Y² on the remaining rows using every power q^a<=Y². For the two tested powers the lcm is <=Y^4=x^o(1). Ordinary Brun–Titchmarsh in the actual classes 2 or -2 plus the appropriate sign modulo 6 (all q,r>3) and N asymp X/L gives

    Pr_X(q^a,r^b | D(p)) << 1/phi(lcm(q^a,r^b))               (7)

uniformly; all moduli are safely below X^{1/2}. For q != r, the phi factors multiply, and sum_{a>=1}1/phi(q^a)=q/(q-1)². For the same q the double power sum is sum_{k>=1}(2k-1)/phi(q^k)=O(1/q). Thus the off-diagonal arithmetic moment upper is O((sum_{q<=Y} log q/q)²), and the same-prime part is O(sum_{q<=Y}(log q)²/q). Both are O((log Y)²) by ordinary prime harmonic summation. This proves (6), including extra multiplicities exactly. The small-child collision contribution in (1) is at most S_Y²/(log D)², so (2) follows from (5)–(6).

For (3) use instead Y=L^A with a fixed sufficiently large A (say A=10), h=4 and bounded t. The large-collision bound above is now O(L/Y) with its fixed affine constant. For small collisions retain the exact affine linkage rather than replace it by S_Y². At distinct q,r<=Y, the same argument with (7) after power truncation gives upper O((log q log r)/(q r L²)) for the expected mass on that pair. Each of the finitely many relations (4) has r comparable to q outside finitely many bounded possibilities, so the sum of log q log r/(q r) on its positive prime solutions converges by comparison with sum_{q>=2} (log q)²/q². The omitted higher-power event costs O(L/Y). This proves (3). In particular the sharper fixed-time bound does not contain an unnecessary (log L)². In (2) we do not claim the same constant when h grows.

## 2. Actual mean column-energy identity without a terminal assumption

For the genuine prime basis projection E_X onto P_X, interpreted in the ordinary counting Hilbert space on the prime labels, (2) gives the unconditional actual Hilbert-Schmidt statement

    0 <= || C_h P E_X ||_HS² - ||P E_X||_HS²
           = N E_X K_{h,0}
        << N(h²/L²+L exp(-c h)).                              (8)

Here each column has its genuine finite support, and the left equality follows by expanding the square of the pushed-forward vector. The counterpart for C_{4,t} has upper O(N/L²) by (3). Thus Collatz pushforward is nearly isometric in the **actual averaged child-column energy**, even though it certainly need not be close to an isometry on arbitrary vectors. This is a quantitative composition estimate for the two genuine dynamics, not a spectral gap claim and not an independent redefinition of P. It was proved before reading any terminal count.

Expand the corresponding parent-minus-child energy:

    || C_{h,t}(P-I)e_p ||²
       = 1+||P e_p||² +K_{h,t}(p)
               -2 sum_q pi_p(q) 1_{T^h(q+t)=T^h(p+t)}.         (9)

The sum in the last line is the exact mixed overlap of the deterministic Collatz image of the parent and the sampled actual child. R105's short-height obstruction shows that for t=0 and h=L^gamma=o(log X) this overlap is zero for every proper prime child, for all large X. The proof in R105 works with either sign of the two-unit neighbor: in its affine equation replace the fixed 2 by -2, and the same absolute integer bound and ensuing power-height estimate hold. Thus the last sum in (9) is exactly 1 if the genuine terminal pair has synchronously met by time h, and 0 otherwise. For the fixed translated menu at h=4 it is exactly the terminal indicator in its specified residue channel, by the verified R105 affine test.

Define the observable signed energy deficit

    D_{h,t}(X) =
       E_X [1+||P e_p||²-||C_{h,t}(P-I)e_p||²].               (10)

Its inputs are the same prime-child columns and the actual finite Collatz map; it does not require evaluating a separate terminal-count statistic. The quantity can be negative because distinct child collisions increase the last energy. There is no general positivity assertion.

Let t_X=|E intersect P_X|/N, where E is the set of both actual terminal endpoints. For t=0 the R86/R87 compatible-chart estimate used in R105 gives at most O(2^h/sqrt h) residue classes modulo 2^h without the synchronous affine merge certificate for the pair of starts p,p+2. It holds at h=L^gamma as well: the finite chart count has its stated h bound, and this smaller horizon only improves the polynomial modulus margin in the actual two-linear-form upper-sieve step of R105. Sift the two prime forms in each such residue class on the true interval; its count is O(X/(2^h L²)) uniformly. Summing gives true terminal failures of weight O(X/(L² sqrt h)), for either direction of the actual pair. This is an absolute upper on missing true twins, not a conditional relative repair assertion for a possibly very sparse twin set. After dividing by N, (2),(9) give the quantitative readout

    D_{h,0}(X)= 2 t_X
       + O(1/(L sqrt h) + h²/L² + L exp(-c h)).               (11)

Choose h=floor(L^(2/5)). Then the error is O(L^(-6/5)). Since the true lower twin count T_2(X) has |E intersect P_X|=2T_2(X)+O(1), we get

    T_2(X) = (N/4) D_{h,0}(X) + O(X/L^(11/5)).               (12)

It is an unshifted single growing-time energy comparison, not an amplification by multiple fixed translation channels. The child-collision loss has been bounded independently of the terminal amount, at a scale strictly below the conjectural pair density. The true covariance estimator of R55 has its own error from arithmetic transfer; (12) does not magically improve that different error.

## 3. Fixed translation channels and genuine residue-localized covariance transfer

There is a stronger fixed-menu energy statement, in a more localized form. For 0<=t<=15 put a=8-t mod16, and write T_{2,a}(X) for the true lower twins p,p+2 with p in the dyad and p=a mod16. Lower parents are p=5 mod6; the upper mate has p+2=1 mod6 and residue a+2 mod16. Even a has no such odd prime roots (apart from irrelevant small cases). For h=4 and this t, the exact R105 table says that the mixed overlap in (9) is exactly 1 on these terminal lower/upper roots and zero on all other true roots at sufficiently large height. Using (3), not a supposition that the distinct-child term vanishes pointwise, gives

    D_{4,t}(X)= 4 T_{2,a}(X)/N + O(L^-2),
    T_{2,a}(X)=(N/4)D_{4,t}(X)+O(X/L³).                     (13)

The O(1) dyad endpoint crossing remains harmless here. This explicitly exhibits the arithmetic dependence of the sixteen tests: they are the partition by the lower residue, not sixteen unrelated opportunities for prime occurrence.

We next show that the R55 covariance transfer can be localized to those very same classes, without assuming any local terminal density or any asymptotic independence of Collatz and prime factors. Take any fixed vector F of completely additive internal-count observables satisfying the R55 covariance hypotheses (for example the genuine count of occurrences of 23; on a terminal it is zero). Let c=c_F be its R55 slope, G=F-c log and V(L)=sum_{5<=q<=X}G(q)G(q)^T/q. Fix an odd root residue r mod16 and a sign e in {+1,-1}, i.e. a reduced root class modulo 48; write P_{r,e} for the prime dyad within that class (p mod6 is e), and N_{r,e}=|P_{r,e}|. Write A_{r-2e,-e} for the integers coprime to 6 in the dyad whose residue mod16 is r-2e and whose mod6 sign is -e. This is the true shifted root residue enforced by D(p)=p-2e. Classical prime AP counting in fixed modulus gives N_{r,e} asymp X/L; the constants below can be uniform over these finitely many classes.

The R55 marked-divisor transfer (round-55/transfer.md equation (1)) extends to these fixed classes with its same divisor main 1/phi(d), after conditional probability normalization. Here is the required arithmetic check rather than an assertion of endpoint independence. In that transfer proof, split signs as already done and factor the marked neighbor N=D(p)=a_mark h. Its residue modulo 48 is now a fixed reduced class. Expand its indicator in the fixed unit characters modulo 48, which multiply the genuine a_mark and h coefficients separately, exactly as the existing proof imposes the sign class modulo6. All tested divisor primes exceed3 and hence are units modulo48. The same marked Hughes theorem has its bounded coefficients multiplied by these fixed unit characters, retaining all actual group assignment, reciprocal tag and error bounds. The finitely many marked-character terms have the same errors; equivalently recover the fixed residue count by normalized complete character projection. In the bare model CRT main, h lies in its unique required reduced class modulo48 because a_mark and the prescribed pinned divisor are units there. The total normalization changes the per-sign main by exactly the fixed reduced-class ratio; normalization by the actual prime count gives 1/phi(d) again. The positive omitted-mark upper sieve and product-boundary losses from the original proof may be bounded by their unrestricted versions times the bounded fixed-class density ratio. The nonunit, repeat-power and proper large-child losses admit the very same upper since all their root summands are nonnegative. Thus the same relative marked-divisor error and the same fixed positive power exponents are available on each conditional root class (or decrease the already fixed exponent). This uses precisely the original R55/Hughes marked input for arbitrary bounded tag coefficients, not a new prime-pair AP asymptotic.

Proceed with the R55 uniform outer mean and second moment calculation. The harmonic child sums A(L),V(L) and their signed cancellation estimates are the original GLOBAL child-prime sums, since we have conditioned the root, not those child sums. The conditional diagonal has leading V(L); the distinct-prime product-boundary and mean terms are controlled by the same estimates with the fixed residue normalization. On nonterminals the proper almost-full-child estimates are still valid by the nonnegative upper just noted. On terminal roots the contribution is exactly the same c c^T L² term times the actual conditional terminal fraction, with the fixed bounded F on E absorbed into lower order by the two-form upper sieve. Shifting from G to F and subtracting the squared mean works verbatim, since the conditional means are cL+O(L^{1/2-delta0}) and the root log length is bounded. Therefore

    Cov_{P_{r,e}} F
        = V(L)+ [|E intersect P_{r,e}|/N_{r,e}] c c^T L²
                                          +O(L^(1-delta0)).   (14)

Uniform integer counting on A_{r-2e,-e} has the same divisor probability 1/d+O(1/X) for each d coprime6, since it is also coprime16. Its normalization differs only by the fixed progression length. The R55 prime-power, mixed product-boundary and signed harmonic cancellation arguments thus give

    Cov_{A_{r-2e,-e}} F = V(L)+O(L^(1-delta0)).                 (15)

These are new local conditional versions of the two population comparison with the same global child harmonic matrix. No terminal equidistribution between r classes was used. All exponents and observable dimensions are fixed. In particular no claim is made for a growing modulus 2^h from this analytic argument.

Put Delta_{r,e}=Cov_{P_{r,e}} F-Cov_{A_{r-2e,-e}} F. For an odd lower residue a define the aggregate of the two matched classes

    Delta^(a) = (N_{a,-}/N) Delta_{a,-}
                       +(N_{a+2,+}/N) Delta_{a+2,+} .

For even a use zero, since there are no such endpoint prime classes at large height. Subtracting (15) from (14) and pairing the two real residues yields

    Delta^(a) =
          (2 T_{2,a}(X)/N) c c^T L² + O(L^(1-delta0)).        (16)

One may equivalently replace cL by the observable global or the corresponding fixed-class mean (up to the existing power error). In combination with the independent collision bound (13), this is the exact local joint covariance-energy approximation

    Delta^(a) = (1/2) D_{4,8-a}(X) mu mu^T
                                      +O(L^(1-delta1)),       (17)

where mu=E_X F and delta1>0 is fixed. The energy error O(L^-2) times the squared mean O(L²) is bounded, so it is not the limiting error in this comparison. The index 8-a is interpreted modulo16. Summing the sixteen local terminal components returns the global R55 covariance gap up to its valid power error; no independence or amplification over translations is asserted.

For the unshifted growing horizon we may instead combine the global R55 formula with (11):

    Delta_X = (1/2) D_{h,0}(X) mu mu^T
                             + O(L^(1-min(delta0,1/5))),      (18)

with h=L^(2/5). This is a quantitative composition of the actual exponent-weighted prime transfer, deterministic Collatz image, and additive-history covariance. The endpoint amount was not an analytic input in the independent child-child estimate or in the fixed-residue transfer. The same Frobenius or scalar-coordinate interpretation as R55 is available.

## 4. What is and is not supplied

The new unconditional mathematical estimate is (8): actual distinct prime children of one root almost never have a Collatz coincidence of enough logarithmic mass to disturb the column energy at the twin-density scale, for the stated short times. It uses the integer affine word relations, literal common-parent divisibility, and a true small-prime-power moment, not a random Collatz cycle model. This is why the Collatz composition can be used in the energy formula even when the full transfer matrices themselves have large many-to-one fibers. The new quantitative readouts (11)-(13) and localized R55 comparison (14)-(17) are consequences of that estimate, R105 and the stated existing first-mark/moment input. The local covariance proof does not follow simply from the exact finite detector table.

The remaining requirement is still an independent signed lower of D or Delta (or another genuine source of new terminal mass). The norms of P, C_h P, or each population covariance alone do not provide the sign of their difference in (10) or (17). In particular (10) can be negative on a nonterminal population because of genuine distinct-child collisions; its now-proved small negative scale is not a positive lower. The conditional variance in each residue can have the same large common V(L) without any new endpoints, fully consistent with finite terminal palettes. We do not infer a twin-prime lower from the ordinary Collatz conjecture or from the rank criterion, nor treat a composite neighbor as an actual prime child. These are finite/analytic paper bounds, with only the previous four-step and height identities being independently Lean-kernel verified.

