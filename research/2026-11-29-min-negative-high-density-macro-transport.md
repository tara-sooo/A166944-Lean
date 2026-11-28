# First-use entropy on the existing density-scale HIGH cohorts

2026-11-29 JST. Continuation of a36ef051 and bc51e304; the previous reverse construction is no longer required. All results below are paper deductions from the inherited source lower and standard upper sieve; not independent peer verification or Lean.

## 1. Source and an upper bound for a word with arbitrary repeated labels

Fix 0<a<c<1/2, one sign s, and an actual first isolated HIGH population of canonical roots A in [R,2R], with cardinality at least c_* R/L^2, L=log R. Its anchors are
    x0=r(v-1)+c_s, h0=r+b_s, n0=h0-x0/2,
    A=x0+r-1,
where r prime in [R^a,R^c], c_+=0,c_-=2,b_+=0,b_-=3; v and rv-2s are rough to a fixed positive power R^delta, and rv comparable to R. This is precisely the source in the displacement-correlation note c4b62aa0. Concrete examples are the established first HIGH plus .2855--.2856 population (c20b70c) and the direct .283--.2835 population of the product-variable Buchstab note, with v prime and opposite side R^.2865-rough and lower .00028 Pi. These source lowers retain their existing review status. No new lower-sieve theorem is asserted here.

Let Q_s be the small-alphabet wall modulus of a36ef051 (here its subscript denotes the small-prime cutoff, not the sign), with Q_s <=(log L)^a0, for arbitrarily small fixed a0>0. Describe a subsequent path by j macro prime labels, their signs, and j+1 small-block even gains in [0,Q_s), for j<=J. These descriptions fix total displacement g. Each distinct macro prime p other than r supplies an independent spatial congruence p|x0-g_pre+e at its first appearance, because its coefficient r is invertible. The residue is uniquely determined by the preceding description. Repeats supply at most further restrictions; do not multiply by their reciprocal again. The original label r is one free symbol, not a fictitious extra pin. Inconsistent congruences are discarded. Let P be the product of these distinct new primes, including any selected first macro pin. The same first-use recursion as a36ef051, now WITHOUT compact old-pin charges, gives total weight over words
    E_J = sum_descriptions 1/P
      <= (J+1) Q_s [C Q_s(log L+J+1)]^J
      = L^(kappa(1+a0)+o(1))
for J=floor(kappa log L/log log L), with prime labels bounded by O(R). Indeed at each step the reciprocal sum over unused new primes is O(log L), and each reused prime or original r has weight one, with <=j+1 choices. Signs and small gains cost <=2Q_s per step.

For every fixed r and description with g=o(R), apply the elementary upper sieve on v in its CRT progression modulo P. Old rough forms v, rv-2s and terminal pair
    r(v-1)+c_s-g-1, r(v-1)+c_s-g+1
are distinct as affine forms after multiplying v by r (all shift differences between old and new are nonzero for large R, because r+g>=r). At ell not dividing r or the nonzero pairwise differences, all relevant roots distinct. Their discriminant has logarithm O(L), so the loss from its prime divisors is (log L)^C, uniformly even for label-dependent g; split divisors at L^4 and use Mertens below that bound and the logarithmic product bound above. Remove the extra prime pins within the sieve cutoff at cost exp(O(J))=L^o(1), taking only primes >=11 in the sieve so every local factor is bounded away from zero. Keep old cutoff at R^zeta and new at Y'=min(Y/2,R^zeta), with small fixed zeta<delta. The clipped Selberg upper (or standard fixed-dimensional elementary upper sieve) with root level R^d gives
    count(r,word) << (R/(r P)) (log L)^C exp(O(J))/(L^2 (log Y')^2)
                   + R^(2d+o(1)).
Constants depend on fixed exponents; take zeta sufficiently small compared to d. This is a count of all possible source parameters, not of dynamically realized words. If a further composite terminal least prime t is distinct from r and all word labels and exceeds cutoff, add t to the progression: main term divided by t and same error. With P<=R^rho, number of descriptions for each r is <= R^(rho+o(1)) by 1<=R^rho/P; if all new labels <=R^o(1) and J=O(log L/loglog L), their number is R^o(1) whenever product cap holds. Errors are o(R/L^2) if c+rho+2d<1 (or c+rho+.5+2d<1 with t near sqrt). This uses only standard upper sieve, no new equidistribution for shifted products.

## 2. Unconditional actual initial depth on the old HIGH cohorts

Fix any 0<gamma<1 (not necessarily >.5 as in the longer adaptive construction), Y=exp(L^gamma), P0=exp(2L^gamma), and kappa(1+a0)<2gamma. All words of <=J macro labels <=P0 have product R^o(1). By Section 1 and sum_{r prime in band}1/r=O(1), the number of roots admitting ANY Y-rough endpoint of such a word is
    << R/L^2 * L^(-2gamma+kappa(1+a0)+o(1)) + o(R/L^2)
     = o(R/L^2).
No finite-twin assumption. This includes the empty word at g=0, because the old source pair is separated from the HIGH landing by r-1.

All remaining actual paths reach J macro events or first label >P0 within
    T=2 ceil(Y)[(J+1)(ceil(Q_s/2)+1)+1],
since each small-only block contains at most Q_s/2 events and every visited center has a factor <Y on one side, hence next event wait <=2Y. Before that stop g<=J P0+(J+1)Q_s=R^o(1). A candidate new large prime p>P0 must divide F=2h0+2w-g+1-2b_e (odd nonzero) and x0-g+e, at 1<=w<=T. The original r cannot occur because x0 mod r=c_s and g even, 0<=g<r-3. Since F=O(r), all eligible p=O(r). For fixed r, prior word and w, sum reciprocal of large factors is O(L/P0); CRT counts <=C R/(r P p), as rPp<=R^(2c+o(1))=o(R), with no additive error. Summing over words and ticks gives
    O(R T L/P0 * E_J) = R exp(-L^gamma+o(L^gamma))
     = o(R/L^2).
This removes the large-label stop and guarantees J actual macro events by T, with subpower gain and absolute height variation. Taking gamma arbitrarily close to 1 and a0 small proves the conclusion for any fixed kappa<2.

Independently fix 0<epsilon1<2gamma, D=floor(L^(2gamma-epsilon1)). Apply the same upper to the empty-word fixed displacement g, for all even 0<=g<=D. The total excluded count is o(R/L^2). Hence first crossing of gain D takes place within T_D=17D/8+395/12+2ceil(Y), by the inherited completed-wait estimate. The clock pin bound with g<=D and w<=T_D excludes crossing label >P0 at cost O(R D T_D L/P0)=o(R/L^2); the old r cannot repeat in this region. All prior moves and crossing landings have total gain <=D+P0. Take the later of the two actual stops. On all but o(R/L^2) of the source roots the same path has >=J macro events AND gain>D within T+T_D, all heights h/h0=1+o(1), all gain R^o(1). This is an actual prefix lower on the EXISTING high-density sources, not another constructed low-to-high cohort.

## 3. Packing and composition with the polynomial stopped relay

All prefixes in Section 2 lie within gain E=R^o(1) and elapsed T'=R^o(1), uniformly. Two distinct same-sign anchor prefixes can meet only if d=x0'-x0 satisfies |d|<=E and |r'-r-d/2|<=T'. For fixed r,d there are O(T'+1) choices r', and distinct r,r' give one spatial CRT class of modulus rr'. As r,r' comparable and rr'=o(R), the count of such near pairs is O(R^(1-a)(E+1)(T'+1))=o(R/L^2), using the exact argument of the polynomial-stopped HIGH note. Same r and |d|<r forces identical root. Delete both endpoints of all near pairs. The conclusion is Omega(R/L^2) pairwise physically disjoint actual prefixes, including asynchronous relative ticks; no assertion of spatial-site separation alone.

Apply the polynomial stopped HIGH theorem to the very same surviving roots, with its existing extra exceptional deletions o(R/L^2). For the .283--.2835 cohort use elapsed horizon floor(R^.04) and gain horizon floor(R^.20), for which .20+2*.04<.283. For .2855--.2856 use the same horizons. The entire new growing-depth and gain>D prefix is before that stop (its elapsed time and gain are subpower). Thereafter the actual path reaches elapsed R^.04 OR gain R^.20, with controlled final overshoot O(R^(.24+o(1))), physically disjoint connectors and heights h/h0=1+o(1). For the separate stretched-time variant choose its horizon exp(L^beta) with gamma<beta<1 and gain R^.20; then the initial prefix is still before the stop, and on its gain branch there are >=(.10-o(1)) L^(1-beta) strictly increasing record labels, by the existing ladder theorem. No branch proportion separately lower-bounded. These are sequential actual continuations with no restart; still no larger fixed height exponent.

## 4. Finite twins: remove the arbitrary offset-list condition on the old source too

Set H=floor(sqrt(R)/L^B0), Y=H/L^C0, B0,C0 fixed positive. Choose rho=.5-c-epsilon0>0 with fixed epsilon0>0. Allow all words with <=J macros and product P<=R^rho, including repeated original r. All descriptions have gain <=J max(R^rho,R^c)+(J+1)Q_s=o(Y). If no twins in the slab, every Y-rough endpoint has a composite neighbor and least prime t between Y and sqrt(2R+O(1)); t distinct from all old and word pins. Its reciprocal sum is O(log L/L). Section 1 gives, with d chosen within the epsilon0 error margin,
    # roots with any such rough endpoint
       << (R/L^2) L^(-3+kappa(1+a0)+o(1))+o(R/L^2).
Thus for kappa<3 with a0 sufficiently small, this count is o(R/L^2). All gain before the first word complexity exit is o(Y), and completed waits sum <=17G/8+395/12. The last next event is within 2Y. Therefore for all but o(R/L^2) of the actual density-scale HIGH roots, a violation of macro count or distinct-new-prime product occurs before first H and within (2+o(1))Y ticks from the anchor. The existence of an exit follows from finite bounded displacement, strict gain at each move and finite waiting at every retained center. Height up to that exit is <=h0+(2+o(1))Y=o(H), even if the final move is large.

For the .2855--.2856 plus cohort, rho=.2134 using epsilon0=.001. It suffices for twin infinitude if, on unbounded slabs, Omega(R/L^2) of those actual source roots first reach H with at most floor(2.8 log L/loglog L) macro events and product of distinct new macro labels <=R^.2134 (choose a0=.05). No separate cheapness hypothesis or displacement list is needed; gain is automatically o(H). This is conditional on a presently unproved survival lower, NOT a proof of twins. Since the new unconditional prefix consumes <=J0<2 logL/loglogL macros and only subpower prime product through its J0th macro event, the product budget has not been consumed at that stage. At the later gain stop it also remains subpower whenever the larger count cap has not already been exceeded. The new forced alternative is independent of the old fixed-offset near-square upper; it does not prove a positive fraction of upward exits.

## 5. Verification and literature scope

The wall, exact first-use recursion and clock pins were audited in 3cc6d76c. A separate executable high-anchor test is recorded alongside this note. It checks finite integer identities and literal trajectory encoding only, not the asymptotic estimates.

Literature screened for a positive macroscopic lower at z=q(v-1). Rakhmonov arXiv:2504.19316v1 Theorem 1.2 concerns a shifted prime product p1(p2+a) but requires x1>=d^2.5, x2>=d^(.5+epsilon) and d<=x^(1/(3+epsilon)); the unshifted prime in our rows is short, so this is not a high-level rough-pair lower. Yang arXiv:2608.13299v2, equation (1.3) and its convolution theorem, has an unweighted integer l interval in lp, not a prime condition on l+1; it cannot be applied by silently restricting l=v-1. Li arXiv:2611.29075v1, Theorem 1.1 and 1.4 (21 Nov 2026), uses fixed nonzero residue and separated modulus weights. Its 8/15 bilinear prime level, and Type-II near balanced factors with SW/rough coefficient, do not give the needed variable-residue two-neighbor lower. Pascadi's smooth-number convolution estimates also require independent factor coefficients; factoring v-1 while retaining primality of v couples those coefficients. No external result establishing the needed shifted-product lower was identified in this search. Do not treat these applicability obstacles as a general impossibility theorem.

The unresolved step remains genuine fixed-exponent ascent on an occupied high cohort, or a positive near-square survival lower before the complexity exits. No new static exponent, M85, twin proof, Lean build or independent specialist verification. Main/core/sibling branches unchanged.
