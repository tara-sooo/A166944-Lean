# A genuine forced-product Chen companion, and exact low-profile countercontrol retaining the true prime root

We prove a positive lower on actual primes P whose neighbor N=P+2 contains TWO prescribed polynomial-height prime labels and whose residual N/b is prime or balanced P2. The aggregate fixed-congruence theorem is unconditional, using only ordinary Bombieri--Vinogradov, Siegel--Walfisz, the multiplicative large sieve, and the classical Chen subtraction. Under the external Dirichlet GRH AP precision already used in R101, it also holds uniformly on the exact polynomial-cutoff predecessor/pad cells of R101, with all their original moving weights. This gives a real countercontrol of the entire low-profile statistics retaining P genuinely prime, and retaining polynomial roughness, but N has precisely three or four prime occurrences. It does NOT preserve the crucial exact Chen restriction Omega(N)<=2.

The distinction from R105 is mathematical: there the countercontrols had P composite. Here P is actually prime, and the false neighbors already have a uniformly bounded, very small factor count on the same positive physical profile cells. The result neither proves that genuine Pprime/N exactly P2 infinitely often nor separates the two alternatives in Chen. That latter false sector is exactly what remains.

Primary sieve sources: Lewulis, *Chen primes in arithmetic progressions*, arXiv:1601.02873v4, Lemma 1.5 and §§4--6 (ordinary Chen subtraction and constants); Matomäki--Zúñiga-Alterman, *Weighted sieves with switching*, Math. Proc. Camb. Phil. Soc. 179 (2025), 351--372, DOI 10.1017/S0305004125000258, §§2--3 (standard scalar linear sieve and switched-weight framework). We do not invoke a new weighted Chen theorem without paying its actual AP and switch remainders.

## 1. The unconditional actual companion

Let x tend to infinity. Fix a modulus m0 divisible by 12 and a class c such that c==11 mod12 and gcd(c(c+2),m0)=1. This is any compatible fixed finite root-residue observation of the indicated orientation. Choose fixed disjoint prime log-height bands

    x^tau1 <= q1 <= x^tau1',
    x^tau2 <= q2 <= x^tau2',
    0<tau1<tau1'<tau2<tau2',

with all exponents sufficiently small. The pairs are actual prime pairs, not formal integer tags. Write b=q1 q2, ℒ for their product set, and delta_max=tau1'+tau2'. We claim that, for suitable sufficiently small positive choices, there are

    >> x/(log x)^2

distinct genuine primes P in [x/2,x-2], P==c(m0), for which some b in ℒ satisfies

    N=P+2=bR,        R prime or product of two primes,
    all actual prime factors of R >= (x/b)^(1/8).             (1)

In particular N has precisely three or four prime occurrences, all above x^tau1 (shrinking tau1 if necessary), and one may require N squarefree with negligible loss. The lower is uniform over the finitely many fixed compatible classes if desired. No GRH is used for this aggregate fixed-congruence result. The implicit constant may depend on the chosen positive bands and m0.

For b=x^delta in its actual range, let Y=x/b, L_b=log Y, L=log x. The real R lies in [Y/2+2/b,Y]. Choose sigma>0 fixed small first; define z=Y^(1/8), D=Y^(1/2-2 sigma), and fix delta_max sufficiently small relative to sigma. In particular b is coprime to m0 for large x, every b-factor lies below z, and the actual divisor-counting modulus for direct Pprime APs satisfies

    m0 b D < x^(1/2-sigma)                                    (2)

with strict slack. For the switched ordinary R APs m0 D<Y^(1/2-sigma). Integer span endpoints for P are the same for all b. The actual R identity is literal, not a new independently sampled affine variable unconnected to P.

Given b, define A1,A2,A3,A4 on the genuine Pprime sequence P==c(m0), P==-2(b), with log-prime weight. A1 requires R z-rough. A2 sums a specified genuine prime v|R, z<=v<=Y^(1/3), on the z-rough rows. A3 consists of R=r1 r2 r3 with z<=r1<=Y^(1/3)<r2<=r3, all actual primes. A4 is the corresponding square-divisor count for v²|R. The elementary Chen inequality on this actual R and actual weight gives the total with (1) at least A1-A2/2-A3/2-A4. We eventually sum over the actual b family; no individual uniform unconditional AP remainder is presumed at polynomial b.

The direct Pprime AP local density for R divisibility at a prime r outside m0 b is 1/(r-1): r|R means P==-2(r) on the reduced class of the genuine prime. For r|m0, r|R is impossible because P+2 is a unit there. For r|b, the extra literal r|R means P==-2(br), with the genuine extra exponent; its local density is exactly 1/r rather than 1/(r-1). These are the actual conditional local densities, including lifted roots. For the upper switch on P=bR-2 with R composed of true primes, the local bad P-root at r outside m0 b is R==2 b^(-1)(r), with conditional density 1/(r-1); r|m0 or r|b gives no bad P-root. The only difference between the two sieve products is therefore prod_{r|b}(1-1/r)=1+o(1) once the cutoffs exceed the b primes, uniformly. Both have

    V(w)=(1+o(1)) K_(m0)/log w

at our fixed-power relevant cutoffs, for the same positive singular product constant K_(m0). This follows by the ordinary Mertens formula and convergent r^(-2) corrections; fixed r|m0 and the prime 2 are omitted in both products. We do not count the forced q1,q2 as fresh independent prime tests.

## 2. Power-range ordinary triple-product distribution without GRH (log precision)

We require:

    sum_{M<=Y^(1/2-sigma)} max_{(a,M)=1}
      |sum_{R=a(M)} C3(R) - (1/phi(M)) sum_{(R,M)=1} C3(R)|
           <<_A Y/(log Y)^A                                 (3)

for all fixed A, where C3 is the genuine triple-product indicator/multiplicity in A3 before P-primality, on the actual slab. This standard convolution BV assertion can be proved directly, so no upgraded level is used.

Split the middle prime r2 and the remaining product m=r1 r3 into fixed-ratio dyads, both of polynomial height in Y, their product about Y. The r1,r3 assignment in m is unique because r1<=Y^(1/3)<r3. Expand Dirichlet characters by primitive conductor f and complementary modulus h, M=f h, using phi(f h)>=phi(f)phi(h), and retain the true imprimitive coprimality masks. For conductor dyads F>=(log Y)^B, separate the slab and ordering r2<=r3 by truncated Mellin integrals with half-integer decision boundary; total coefficient cost (log Y)^C, negligible polynomial truncation error, bounded sequence l2 norms. The primitive multiplicative large sieve with Cauchy gives, writing actual dyad heights U,V,

    (log Y)^C [Y/F + Y/sqrt U + Y/sqrt V + F sqrt Y].

This is arbitrarily-log-small after choosing B large for the first term, and the other terms are fixed-power-small by both polynomial heights and F<=Y^(1/2-sigma). The complementary modulus reciprocal sum has only log-power cost. For f<(log Y)^B nonprincipal, first fix the actual r1,r3 pair and count the remaining true r2 prime on its actual interval (slab and order intersected). Ordinary Siegel--Walfisz in log-power moduli gives arbitrarily-log-small absolute error relative to its dyad length. Any imprimitive h-excluded prime at these polynomial heights costs O(1), or a fixed log bound. Summing the other pair, the normalized small-conductor family, and the h harmonic sum loses only fixed log powers, paid by taking the SW exponent sufficiently large. This proves (3) uniformly for the real scaling Y=x/b, since Y has fixed-positive-power height in x and the thresholds are fixed in log Y. The proof uses no external GRH; when power precision is desired the same proof with GRH replaces the log-conductor cutoff by a small power, exactly as in R100.

We also use ordinary BV for the direct log-prime root P, with all fixed divisor-power weights needed in summing moduli of (2). Explicitly, if E_M is the nonnegative maximal ordinary AP error at modulus M, then |E_M|<=C x L^C/M by an elementary AP count and the principal term. Therefore for fixed C0

    sum_{M<=x^(1/2-sigma)} tau(M)^C0 E_M
      <= (sum_M E_M)^(1/2) (sum_M tau(M)^(2 C0) E_M)^(1/2)
      <<_A x L^-A,

using ordinary BV at arbitrary-log precision and the ordinary fixed divisor-power harmonic moment in the second factor. It is legitimate to use prime-only log weights in this range, since prime-power removal in the total contributes fixed-power-small error at level <1/2 (with fixed divisor-power weight). For each actual modulus M the possible b,k factors and the distinguished A2 prime v are all divisors of M, with bounded number of divisor indices, and the linear-sieve coefficients have magnitude <=1. Thus their exact representation multiplicity is at most tau(M)^C0, not a count of all polynomial b choices. This proves the needed DIRECT summed prime AP error. In the switched A3 use (3) per actual b and sum its error; sum_b Y = x sum_b 1/b << x, so an arbitrary-log saving persists. These two mechanisms are distinct: ordinary log-precision BV suffices for the aggregate b theorem, not for a uniform individual b of polynomial height.

## 3. Genuine Chen constant on the residual, including its changed length

Let X0=x/2, and normalize the log-prime-weighted direct main for b by

    Z_b = X0 K_(m0)/[phi(m0) phi(b) L_b].

Use the ordinary lower linear sieve at z for A1, upper at D/v for each target pin in A2, with the genuine direct local factors from §1. Summing over b, their model coefficients (in units Z_b) are the same as the ordinary Chen calculation:

    A1 >= sum_b [8 f(4)-small] Z_b + o(sum_b Z_b),
    A2 <= sum_b [8 J2+small] Z_b + o(sum_b Z_b),
    f(4)=(exp(gamma_E)/2) log3,
    J2=integral_(1/8)^(1/3) F(4-8t) dt/t
       =(exp(gamma_E)/2) log6.

The small constants arise from sigma, the fixed linear-sieve accuracy, and o(1) local-product changes. These formulae are main estimates on the actual AP sum proved in §2; the target prime v in A2 lies above the b-factors, and its conditional density is unchanged. The product density at r|b includes the exact extra valuation lift.

For A3 switch to ordinary true R triples of length Y=x/b and use the upper linear sieve on P=bR-2 at w=Y^(1/2-3 sigma), level D; its parameter s tends to 1 as sigma->0. The actual class of R modulo m0 is (c+2)b^-1, a unit. The actual P bad class modulo r not dividing b,m0 is 2 b^-1, also a unit. The switching main sequences therefore have exactly the local densities stated in §1. In (3), the principal correction for triple factors sharing a new sieve-index prime is power-negligible, since these true triple factors all exceed or equal Y^(1/8); the reciprocal divisor-index weight after choosing such a factor is O((log Y)^C Y^-1/8). The fixed class primes give no such overlap. Multiply the switched cardinality by at most log P<=L.

The ordinary triple main is <= (I+o(1))Y/(2 L_b), with the same I<=.364 of Lewulis §6. The sharp ordinary switched upper coefficient must include the changed residual length and the original log-prime weight. Relative to Z_b it is

    [4 exp(gamma_E) I + small] * [phi(b)/b] * [L/L_b].        (4)

Indeed the ordinary triple count contributes X0/(b L_b), not X0/L; the log-root factor is L, and its upper P sieve product is K_(m0)/log w. Comparing this with Z_b gives exactly phi(b)/b and L/L_b, up to the negligible local factors of b noted in §1. The factor L/L_b cannot simply be omitted, but is 1+O(delta_max). Use the per-b switched BV error of §2 before summing.

A4 is genuinely negligible even in aggregate: for each b raw R multiples v² at v>=z count O(Y^(7/8)+Y^(1/3)); summing over b gives O(x^(7/8+delta_max/8) L^C) plus a smaller term, by sum_b 1/b=O(1). Multiply by L. Hence the genuine Chen lower summed over b equals at least the positive fixed margin, up to arbitrarily small fixed errors, of

    8 f(4)-4 J2-2 exp(gamma_E) I/(1-delta_max)
      = 2 exp(gamma_E) [log(3/2)-I/(1-delta_max)].

Choose delta_max small enough, in addition to (2), that this is strictly positive (possible since .364<log(3/2)). This proves a genuine log-prime-weighted lower >>sum_b Z_b after the A1-A2/2-A3/2-A4 subtraction. The total reciprocal mass of b is a fixed positive constant up to o(1), by Mertens separately in the two prescribed bands; phi(b)/b=1+o uniformly. Consequently sum_b Z_b >>x/L. Dividing the log-prime weights by at most L gives the asserted aggregate cardinality lower. Each actual N≤x has at most O(1/tau1) factors among the b-prime ranges, so the number of representations by the two ordered band prime tags is bounded by a constant. Distinct true roots therefore number >>x/L². In (1) neither b prime divides R, because both b primes are below z and R is z-rough. If R is a prime square, the raw residual square count summed over b is <=x^(1/2+delta_max/2) sum_b 1/b, negligible. Hence the three/four-factor conclusion can include squarefreeness.

This is an unconditional theorem on an actual Pprime sequence with two forced polynomial true prime tags in its neighbor. It does not rely on accepting P as a rough surrogate or on a finite-color/finite-twin assumption. Its factors are explicitly bounded away from the low-prime range.

## 4. Uniform exact polynomial predecessor-and-pad version (external GRH precision)

Here we use the project's external Dirichlet GRH, not the previous unconditional aggregate log-precision result, to carry small polynomial individual predecessor profile cells. On the R101 physical profile u=(P-1)/2, fix any exact selected d and prescribed pad a, all their exact valuations and absence masks. Require b coprime to both and to the observed tracked prime universe; this is ensured by choosing the two b-bands above the tracked cutoff and, if desired, above all individual permitted pad prime heights, or by excluding the bounded list of actual pad primes from the b bands (reciprocal loss o(1)). The b-primes remain below Y^(1/8).

For a fixed b, the direct genuine Pprime AP modulus is the literal

    12 b d a e e_a k

with b*k including the extra exponents at b-primes, e,e_a the predecessor-literal lift products from R101, and k a residual-R target sieve index (including v for A2). The switched actual R AP modulus omits the b base pin, replacing the fixed predecessor classes by R==3 b^(-1) on their actual products; it uses the true P bad root R==2 b^(-1) when available. Different reduced classes at a common prime are incompatible just as before. The combined exponent budgets, for sufficiently small fixed b exponent, zeta,rho and the chosen fixed predecessor block ranks, are respectively <1/2-sigma in x and <1/2-sigma in Y. For instance reserve the tracked/pad log-modulus cost + delta_max(.5+2 sigma)L within the direct prime level's fixed sigma margin. The switched level also retains fixed slack since Y=x/b is polynomial height.

All joint predecessor mask errors are assessed with R101's actual pointwise vector bounds and conditional model gap. At each unselected observed predecessor prime r, the forbidden class P==1 and the R-bad class P==-2 are distinct reduced roots (on the switch R==3 b^-1 versus R==2 b^-1). Selected valuation lifts are exact, and b-primes are outside the observed predecessor universe. Therefore the previous conditional-on-target-hit block estimates apply with the same uniform local factors H_(d,a) on both sides. The finitely many b factors only modify the direct/switch model products by 1+o. All triple factors are above the observed and b primes by the chosen margins, so only the target-sieve-index principal-unit correction remains, handled as in §3. The same real log-root normalization yields the factor (4), not an assumed identical switched scale.

Now use GRH power precision for the direct ordinary prime AP sum and for the ordinary R triple AP distribution as in R100 (the proof of §2 splitting small primitive conductors at a small power and using GRH there). For fixed b, all d,a,e,e_a,k divisor representations of a combined modulus have tau(M)^O(1) multiplicity; the actual moving weights have size x^o, or factor out their known constant on a fixed d. Thus the absolute expansion errors are x^(1-eta+o(1)) for some fixed eta>0 (take the smaller exponent of both AP theorems and the square-term margin). This applies even separately to any fixed d,a,b. Choose their total positive-pin height budgets small enough that d a b<=x^(eta/4) for the whole admissible family (the small exponents can be chosen after the final fixed AP levels and eta). Then these remainders are negligible relative to the individual positive natural main. The local predecessor factors H_(d,a) do not hide any actual prime assumption; on each cell they are bounded below by the reciprocal pin products times fixed inverse log powers.

In particular, with M_1(d,a) the exact Nprime/P-Wrough Cramér model of R105 on this physical predecessor profile (at a fixed sufficiently small profile error), the genuine Pprime weighted count T_b^(3/4)(d,a) on this cell satisfying (1) has

    T_b^(3/4)(d,a) >> M_1(d,a)/phi(b)                          (5)

uniformly in every such prescribed b. To see the normalization compare the log-prime margin of §3, now multiplied by the actual common selected predecessor factor, divided by L, to the R105 M_1: the ratio includes only exp(-gamma_E) L/L_b and the reciprocal phi(b), up to fixed positive constants. The same true direct linear upper sieve for the R z-rough rows, with all joint masks and level budget, gives a matching upper O(M_1(d,a)/phi(b)); the event (1) is a subset of those actual rows. This upper does not require switching or an assumed prime-pair estimate. These comparisons are within the exact same physical d,a profile and actual Pprime population.

Sum (5) over the b family with its positive reciprocal mass, omitting any of the bounded pad-factor primes if needed. Since true N admits at most a fixed number of b choices, the weighted count F_(3/4)(d,a) of the genuine Pprime roots in this UNION, with N squarefree precisely three or four factors and all factors at least x^tau1, satisfies

    c M_1(d,a) <= F_(3/4)(d,a) <= C M_1(d,a)                  (6)

uniformly for fixed positive constants c,C. This is a real-Pprime, polynomial-rough and bounded-factor false population on each exact polynomial low predecessor/pad cell. The lower uniform per cell is stronger than an aggregate low-observation probability; it deliberately uses the verified individual-modulus precision and small positive pin budgets. We do NOT extrapolate that individual relative theorem to large polynomial b outside the stated capacity.

## 5. Actual-Pprime countercontrol and the exact remaining limitation

Fix one permitted pad a. On the disjoint physical predecessor profile cells d, let T_C(d,a) be the genuine Chen Pprime/neighbor P1-or-P2 weighted count of R101. By its verified lower and ordinary upper in the same sufficiently small per-cell margins, T_C(d,a) is comparable to M_1(d,a). Define a new real supported positive measure by taking solely the true Pprime rows of (6), and multiplying their original positive cell weight by

    omega(d,a)=T_C(d,a)/F_(3/4)(d,a).

The multiplier is bounded above and below by positive constants uniformly in the actual cells. This measure agrees EXACTLY with T_C(d,a) on every predecessor profile cell, and hence with its true low-profile marginals under arbitrary profile-only tests. Every represented root is a genuine prime P (unlike the composite-P countercontrols of R105). Its actual neighbor N is squarefree composite, with all factors polynomial-high and Omega(N) exactly 3 or4. Nothing is being independently sampled or inferred from a low residue flag.

The new countercontrol thus preserves the genuine P-prime condition, all recorded low predecessor/profile values and the prescribed pad, as well as polynomial target roughness and a fixed small bound on its prime factor count. It is an obstruction to deductions using these data alone. It does NOT preserve the exact Chen restriction Omega(N)<=2, and is not a counterexample to an actual assertion that includes that restriction. Indeed an independent construction of an infinite actual Pprime/N exactly-P2 countercontrol would already settle one of the two separate alternatives left open by Chen, which the ordinary theorem does not supply. Forcing just one polynomial target prime b by the same proof gives the literal N=P2-or-P3 alternative; removing its P3 alternative is itself an additional parity-sensitive genuine-prime problem.

Consequently no new positive T_1 lower on the exact genuine Chen P1/P2 population follows. The missing scalar is a one-sided true Pprime correlation which suppresses the remaining N exactly-P2 mass relative to the true N-prime atom on that population, not simply a better low-profile or bounded-rough factor test. The previously approved R105 model proportionality and coefficient budget remain separate: the present exact countercontrol strengthens the obstruction to dropping true Pprime from consideration, but cannot be substituted for a countercontrol within exact P1/P2. No twin-prime proof, full original ordinary top-slot condition, or global compatibility across overlapping varying pad labels is claimed.
