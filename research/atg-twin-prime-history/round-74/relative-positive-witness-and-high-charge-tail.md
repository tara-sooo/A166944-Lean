# R74: relative positive witness transfer and high-charge tail on actual rough cofactors

A one-sided relative strengthening of R73's capped result, with no growing-order analytic discrepancy input. It also transfers the *uncapped* large individual child tail, with an arbitrarily small fixed loss in the tail exponent, from the actual lower-height prime labels. The remaining small-label tail is a positive independent comparison on the **actual charge table**, not a Gaussian assumption. All upper bounds below hold on the very same relative actual prime population; in particular the base source may be power-sparse.

## 1. Setup and the positive pin upper

Let L=log X, H=log L. Fix theta<1, d/phi(d)<=D0, and arbitrary nonnegative real weights w_d on genuine six-unit moduli d<=X^theta. Include a fixed six-unit factor a0 in d if desired, increasing theta by an arbitrarily small fixed amount. Let C be any subpopulation of the actual incidences

    X<p<=2X, p prime, p=epsilon (mod 6),
    p=d b+2 epsilon, epsilon in {-1,1}, P^-(b)>Y,

with weighted mass N satisfying

    S=sum_d w_d/phi(d),
    N>=c0 X S/(L log Y).                               (1)

We assume S>0 and Y>=5. We do not infer (1) for arbitrary weights. It is an input: e.g. the R74 lead exact prescribed rough factor population for sub-half d, or the R74 arithmetic actual extracted population for fixed inverse-log rare tags beyond half. We will explicitly specify when b must be composite. All upper estimates apply to subpopulations even if their defining further restrictions depend on the whole genuine history. G is the fixed bounded-terminal compensated additive charge, |G(q)|<=C_G log q, with the R55 actual fixed dyadic prime moments E|G(q)|^j<<_j (log q)^(j/2). We use in particular

    sum_(q<=X) |G(q)|/q << sqrt L,
    sum_(q<=exp(v)) |G(q)|^j/q <<_j 1+v^(j/2) (j>=1),

by Holder on each constant-ratio prime dyad and summation. No uniformity in the orders of the R55 moment constants is presumed. Use the same external analytic hypotheses as those papers.

Fix kappa>0 with theta+kappa<1, with fixed slack. Suppose log Y=o(L), or Y<=X^delta with delta sufficiently small fixed in terms of that slack. For every six-unit Y-rough h<=X^kappa (not necessarily squarefree), we have the raw true upper

    #{p on d-incidence, b Yrough, h|b}
       << X/(L log Y phi(d) phi(h)).                    (2)

Indeed put b=h c. The free c-interval has length comparable to X/(dh), a fixed positive power of X. The conditions are p=dh c+2epsilon prime, c Yrough. Apply the fixed-dimensional upper sieve to c: for ell>=5 up to Y, exclude c=0 and, when ell does not divide dh, the distinct prime root c=-2epsilon/(dh); above Y and up to z=X^eta exclude only the latter when defined. Choose eta fixed small against the slack, then choose delta<eta if using a polynomial Y. The local dimension is at most two, with singular series bounded relative to the two ordinary products by O((dh)/phi(dh)); the root 0 is always present in the first range and the second distinct root disappears only at primes dividing dh. At ell=2,3 keep or drop the original sign restrictions for the upper. The ordinary upper sieve at this fixed level has product bound O(1/(L log Y) times (dh)/phi(dh)); e.g. choose a fixed sufficiently large ratio of level to z in the standard upper bound, with power-small rounding from the O(2^omega(e)) lattice remainders below that level. The free interval has fixed power slack, so these errors are negligible uniformly in d,h. Every actual p exceeds z. Since phi(dh)>=phi(d)phi(h), the claimed bound follows, including repeated factors or h sharing d. If a non-rough h is tested its count is zero.

Consequently for *any* positive test B(h) on actual h<=X^kappa with P^-(h)>Y,

    E_C sum_(h|b, h<=X^kappa) B(h)
       <= C_1 sum_(h<=X^kappa, h Yrough) B(h)/phi(h).   (3)

Here E_C uses weighted probability divided by N, using (1). This is a relative estimate without any bound on the magnitude, degree, number of factors, or factorability of B; all sums are nonnegative finite. In particular this upper does not require the Hughes growing marker transfer or a prime asymptotic for any individual d. It is not a signed equality.

## 2. Capped absolute child charge on the arbitrary relative population

For any fixed D,A>0 there is a small fixed b0>0 (depending also on kappa, G and the fixed data) such that

    Pr_C { sum_q v_q(b)|G(q)| 1_(|G(q)|<=b0 sqrt(L/H))
                           >=D sqrt(L H) } <<_(A,D) L^-A.         (4)

We give a proof that differs from the moment expansion R73. Let Z=X^(kappa/2). Split the distinct actual factors q<=Z into successive groups, appending a factor until multiplying the product by the next factor would exceed X^kappa. Every closed group has log-height >kappa L/2 and every group has log-height <=kappa L. Since log b<=L+O(1), their number is at most K=ceil(2/kappa)+2, a fixed integer, including an incomplete last group. Factors q>Z altogether have at most O_kappa(1) literal occurrences and their capped charge is O_kappa(sqrt(L/H)).

Define g(q)=|G(q)|1_(|G(q)|<=b0 sqrt(L/H)) on q<=Z, zero otherwise. For t=T sqrt(H/L) with T fixed and positive, choose b0 so T b0<=1/4 and put x_q=exp(t g(q))-1. For every group I the actual h-products of subsets of I are Y-rough and <=X^kappa, with

    exp(t sum_(q in I)g(q)) = sum_(h formed by subset of I) prod_(q|h) x_q.

It is therefore at most the single positive divisor statistic on b appearing in (3), with squarefree h supported on q<=Z and B(h)=prod x_q. This bound is on the maximum over its groups, not a replacement of the actual groups by a random partition. Its relative expectation by (3) is at most

    C_1 prod_(Y<q<=Z)(1+x_q/(q-1))
          <= C_1 exp(C_2 T sqrt H),                    (5)

since x_q<=2t g(q) and the actual harmonic absolute first moment is O(sqrt L). If the first-copy capped sum over q<=Z is >=D sqrt(LH)/2, one of its groups has charge at least D sqrt(LH)/(2K). Markov using (5) then bounds this event by C_1 exp(-TD H/(2K)+C_2 T sqrt H). Select T sufficiently large in terms of fixed A,D,K, then choose b0 as stipulated. There is no assumption of a growing Gaussian moment.

Repeated copies are harmless at this scale on the same relative cohort. Put U(n)=sum_q(v_q(n)-1)_+ log q. For six-unit ordinary integers n<=B the positive divisor expansion of exp(t0 U(n)) at fixed 0<t0<1/2 gives sum<=C B, since its local nonconstant harmonic term is O(q^(-2+t0)). Dropping primality and roughness, on the d-incidence b<=3X/d there are thus at most C(X/d)exp(-t0 u0) residuals with U(b)>u0. By (1) their relative probability is <= C L log Y exp(-t0 u0). The repeated-copy absolute charge is at most C_G U(b). For u0 a suitable fixed multiple of sqrt(LH) this is smaller than any fixed inverse-logarithmic power. Take the two small deterministic and repeated charges within half of the original D threshold (or equivalently redo the first-group bound with a smaller fixed D). This proves (4). The result is relative even to an arbitrarily tiny S once the genuine lower (1) is supplied.

## 3. Large-charge small-height labels: a positive independent witness bound

Keep the same Z and K. Let T0=b0 sqrt(L/H) and let J consist of all actual primes Y<q<=Z with |G(q)|>T0. The indicator of this high-charge set is not reselected in a model. Its harmonic intensity satisfies

    Lambda=sum_(q in J)1/(q-1) <<_{b0} 1+log H.         (6)

For q<=exp(L/H), use 1_(|G|>T0)<=|G|^2/T0^2 and the actual harmonic second moment O(L/H); for q above that point use ordinary prime Mertens. This also applies with either signed one-sided charge instead of the absolute charge.

Let I_q for q in J be comparison independent Bernoulli variables of parameters 1/q. For any R>0, the event that the genuine sum of first-copy high charges over J dividing b is >=R has a witness h|b, h<=X^kappa, formed by a subset of J of total charge >=R/K. Indeed the same grouping of actual factors with products <=X^kappa gives such a group (and one may discard its irrelevant factors). Use (3) with the **indicator** of precisely these high-charge subset products. The unrestricted positive Euler sum over J-subsets has the identity

    sum_(S subset J, sum_(q in S)|G(q)|>=R/K)
                   prod_(q in S) (q-1)^-1
    = prod_(q in J)(1+(q-1)^-1)
         Pr{sum_(q in J) I_q |G(q)|>=R/K}.

The independent probability is an upper comparison, since the product cap in (3) has now been dropped. It follows exactly that

    Pr_C {sum_(q in J, q|b)|G(q)|>=R}
        <= C_1 e^Lambda Pr{sum_(q in J)I_q|G(q)|>=R/K}.             (7)

Thus the loss from this positive witness enumeration at the growing small-charge cutoff is polynomial in H, rather than polynomial in L, and its weights remain bounded indicators even if the true charge values are very large. Tests of many high labels by their true count or charge can also be used directly in (3). In particular for their number M_J on b, if M_J>=K k then some group contains >=k, hence

    Pr_C {M_J>=K k} <= C_1 Lambda^k/k! .              (8)

Taking k comparable to H gives a tail smaller than every fixed L^-A; this does not require fixed-order moment constants with growing order. Equation (7) differs from a full independent signed comparison: there is a fixed threshold loss K, the Euler tail on the actual high-charge table is still unknown at rare scales, and no cancellation of overlapping witnesses has been used. Repeated copies can be removed as in section 2 for R comparable to sqrt(LH) or greater.

## 4. Macroscopic factors: relative transfer of arbitrary genuine label tails

Suppose now the actual population C in (1) consists of composite Y-rough b, and Y/(L log Y) tends to infinity (e.g. log Y=H^C for fixed C>1, or log Y=L^tau, or the fixed small polynomial rough cutoff when a lower is separately available). Fix nu>0 and any actual prime subset A in [X^nu,2X]. For ratio-two prime dyads Q=2^j let rho_A(Q) be the fraction of actual primes q in [Q,2Q] which belong to A. For every separately fixed integer r>=2,

    Pr_C {some q|b with q in A}
       <<_(r,nu) (1/L)
             sum_(X^nu/8<=Q<=4X, Q=2^j) rho_A(Q)^(1-1/r).       (9)

This also bounds the expected number of such distinct labels, by the incidence sum used in its proof. A subset may be defined by any actual history observable at its own prime label, with no prime distribution hypothesis on that subset. The upper is a true aggregate relative comparison with the same d weights.

Proof: fix d and one sign, and write b=c q. The cofactor c>1 since b is composite. It is Y-rough, possibly sharing q. On c~B, Q0=X/(dB), put F(q)=#such actual rough c for which dcq+2epsilon is prime in the required parent dyad. We may enlarge the q range to [Q0/4,4Q0] and the sign classes for an upper; only blocks intersecting q>=X^nu are needed. In particular log Q0 is comparable to L and B>=Y/2. We claim for fixed r

    sum_(q prime in this range) F(q)^r
        <<_(r,nu,D0) Q0 sum_(1<=j<=r) (B/log Y)^j / L^(j+1)
        << Q0 B^r/(L^(r+1) (log Y)^r).                          (10)

Expand r tuples of c and group by their j distinct c values. On any such tuple the j+1 prime forms q,dc_i q+2epsilon have distinct rational roots, and no fixed prime divisor greater than the number of forms except the usual local collisions. The ordinary fixed-dimensional upper sieve in q of polynomial interval gives O_{r,nu}(Q0/L^(j+1)) times a singular upper

    C_r J(d)^r prod_i J(c_i)^r prod_(i<l) J(|c_i-c_l|)^r,
    J(n)=prod_(ell|n,ell>=5)(1+C_r/ell).

For example for ell>2(r+1) outside d,c_i and nonzero differences, the roots are all distinct and the local factor divided by (1-1/ell)^(j+1) is 1+O_r(ell^-2). Eliminated or colliding roots at the exceptional primes inflate by at most 1+O_r(1/ell); smaller primes cost a fixed constant (a zero local factor causes no upper problem). Use fixed sufficiently small power level of Q0 for the sieve; its rounding is power-small uniformly in coefficients. This is the same ordinary two-/three-form upper sieve as R74 arithmetic, now with arbitrary separately fixed dimension. The J(d) factor is bounded since d/phi(d)<=D0. The J(c_i) factors are bounded uniformly (indeed 1+o(1)) since c_i are Yrough and c_i<=3X, Y>>L logY.

For clarity the conditional rough singular average retains **all j** rough densities. For every fixed s,

    sum_(c,c'~B both Yrough, c!=c') J(|c-c'|)^s
                          <<_s B^2/(log Y)^2.                     (11)

Expand J^s as squarefree divisor sum with coefficient <=C_s^omega(l)/l. For l<=sqrt B, pick c from O(B/log Y) rough integers and count c' congruent to c mod l, rough to Y'=Y^(1/1000). The free progression length is at least sqrt B, and at its primes up to Y' dividing l the original c is a unit. Ordinary one-dimensional upper sieve thus gives O(B/(phi(l) log Y)), uniformly in l. The convergent sum sum_l C_s^omega(l)/(l phi(l)) pays these terms. For l>sqrt B and l<=B (up to a fixed factor at endpoints), there are O(B^2/l) ordinary unequal pairs since the nonzero difference is a multiple of l. Summing the tails with C_s^omega(l)<<_s,eta l^eta gives O_s(B^(2-c)), negligible here. This proves (11). For a j-tuple of distinct c values, take Holder with the finite number of pair factors, extend all remaining coordinates to the entire rough c set, and apply (11) to the one pair and sufficiently large fixed moment of its J. The resulting singular sum is O((B/log Y)^j); when j=1 use the single count. Finite partitions of r cost only constants. The last inequality in (10) follows from B/(L log Y) tending to infinity uniformly.

Use Holder on the actual q subset A in the block, with exponents r/(r-1),r. Its size is <=C (Q0/L) times the sum of rho_A on a bounded number of covering ordinary dyads, by the ordinary PNT. Thus (10) bounds the contribution by

    << (Q0 B/(L^2 log Y))
                  sum_(covering Q) rho_A(Q)^(1-1/r).

For fixed d the successive B powers of two give successive Q0 powers of two, so every covering global Q occurs at most O(1) times. Sum all blocks, use Q0 B=X/d, multiply by w_d, sum d and both signs and divide by (1). This proves (9). The bound also applies if A prescribes e.g. |G(q)|>R or a threshold at its own log-height, and it is stronger than taking the sup over the relevant q dyads. It is not an independence assertion between c and q. In particular it costs no additional log Y in the relative upper. The exponent 1-1/r may be as close to one as desired for a **separately fixed** r; its constant is not known uniform in r.

If the population includes prime b, the c=1 sector is separate. For each d its true prime count is at most O((X/d)/L^2) by the two-prime upper for b, db+2epsilon. If restricting b itself to A, one also has the upper by its ordinary actual-prime count (X/d)/L times the covering-dyad fraction. Dividing after the w_d sum bounds the relative contribution by

    << min(log Y/L, log Y sup_Q rho_A(Q)).                           (12)

Here Q ranges over the containing polynomial prime dyads. For logY=o(L) that sector can be deleted at relative o(1), not generally arbitrary L^-A accuracy. This is why (9) is best stated on the same composite residual population with the genuine lower (1).

## 5. Fixed moments for the full rough cohort, and exact recursive tail statement

For all fixed even m>=2, the full absolute literal charge A(b)=sum_q v_q(b)|G(q)| obeys on composite C

                    E_C A(b)^m <<_m L^(m/2),                       (13)

under the roughness assumption of section 4. This also holds on the **full** rough population when log Y<=L^tau for fixed tau<1 and Y/(L logY)->infinity. The point here is arbitrary nonnegative base weights once (1) is valid, not factorability after selecting the high-charge exceptions. For low prime powers q^j<=X^nu choose nu sufficiently small with m nu<=kappa. Expand the positive m-th power of this part, grouping equal primes into the lcm h. Apply (3) to the resulting nonnegative coefficients; the prime-power exponent sum of any fixed multiplicity block r0, sum_(j_1,...,j_r0>=1) q^-max(j_i), is O_r0(1/q). The R55 harmonic moment then gives O_m(L^(m/2)). For high repeated powers q^j>X^nu with j>=2, the elementary reciprocal sum is O(X^-nu/4) (compare the convergent series q^(-3j/4)); ordinary integer residual counts, with floor+1 absorbed because each possible power is <=3X/d, show this entire exceptional mass relative to (1) is power-small even after multiplying by L^m. There are O_nu(1) distinct q>X^nu in one b. For composite b use r=2 in (10), Cauchy with sum_(q~Q0, prime)|G(q)|^(2m)<<_m Q0 L^(m-1), and sum O(L) blocks. This gives per d O((X/d)L^(m/2-1)/log Y) for their summed m-th powers, as required. Apply the elementary finite-sum inequality to reassemble the low, high and repeated parts. For c=1 in the full population, take a separately fixed integer s>1/(1-tau) and use Holder on the two-prime upper and the actual fixed ms-th prime moment. The resulting numerator per d is O((X/d)L^(m/2-2+1/s)); its relative scale is L^(m/2) times (log Y)L^(-1+1/s)=o(1). This proves the full assertion. The corresponding full polynomial-rough b-prime sector is not covered by this argument; the composite-only version is covered.

In particular fix D>0 and consider the omitted high-charge contributions to the event |G(b)|>=D sqrt(LH), or the stronger absolute A(b)>=D sqrt(LH). On a composite relative population choose b0 using section 2 at a smaller fixed threshold, and remove repeated-copy costs as there. For q>Z there are at most a fixed number M=ceil(3/kappa) of actual distinct factors. If the large-label sum is >=R (where R is a fixed fraction of D sqrt(LH)), then some q>Z has |G(q)|>=R/M. If the small-label uncapped sum is >=R, use (7). We obtain a genuine **recursive tail upper on the same population**: for each separately fixed A0>0,

    Pr_C {A(b)>=D sqrt(LH)}
      <= O(L^-A0)
          + C exp(Lambda) Pr{sum_(q in J) I_q |G(q)|>=R/K}
          + (C_r/L) sum_(Q>=X^(kappa/2)/8, Q<=4X, Q=2^j)
                rho_{|G|>=R/M}(Q)^(1-1/r).                        (14)

The thresholds use the same deterministic true charge table; the actual q labels in the last term are at their own lower height. One may keep the more precise q-dependent thresholds directly in (9). The independent comparison term is a positive sum, not the unproved right-side signed discrepancy. For a non-composite relative population add (12). This is a separation of the omitted tail into two explicit components, both relative to the original weights. Fixed moments already make them small in various fixed-power-normal windows, but they do not give arbitrary L^-A for either component at the critical sqrt(LH) scale. In particular normal macros at their own height can exceed the small-charge cap. The known nested rare-deficit constructions also preclude treating all genuine child charges as uniformly Gaussian in an arbitrary tail. Neither r nor the charge moment order is taken to grow, and no circular recursive rate is inferred solely from (14). It is the remaining genuinely arithmetic charge tail on actual lower-height primes (and its positive small-factor compound distribution) that is now isolated. No new twin-prime lower, full growing moments, or new external formal verification is asserted.
