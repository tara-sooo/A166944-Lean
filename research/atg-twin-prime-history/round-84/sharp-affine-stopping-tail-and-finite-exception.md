# R84: sharp affine stopping-time tails, rare-window precision, and isolated exceptions

This strengthens R83 on actual positive integer trajectories. It gives a sharp exponential **and polynomial** tail for finite stopping times up to the complete residue scale, and explains precisely which inference cannot be made from an almost-sure finite-observation model. No converse or equivalence between the twin-prime conjecture and the Collatz conjecture is claimed.

## 1. A sharp theorem for actual full-branch affine dynamics

Let the map and hypotheses of R83 be

    T(n)=(a_i n+c_i)/b,   n=i mod b,    i=0,...,b-1,

where b>=2, a_i>=1 and c_i>=0 are integers, gcd(a_i,b)=1, the formula is integral in its designated class, and positive states map to positive states. Put x_i=log(a_i/b), and assume

    (1/b) sum_i x_i<0<max_i x_i.

Let tau(n)=inf{j>=1:T^j(n)<n}, with infinity allowed. For an interval J of N consecutive positive integers whose minimum is at least X, define M_J(k)=#{n in J:tau(n)>k}. Put

    psi(t)=log[(1/b) sum_i exp(t x_i)],
    t_*=argmin_{t>=0} psi(t),   I=-psi(t_*).

Then t_*>0 is finite, unique, and 0<I<log b. Indeed the x_i are not all identical, psi is strictly convex, psi'(0)<0 and psi'(infinity)>0; the positive branch gives E exp(t_* x_i)>1/b. There are constants depending only on the map such that, whenever

    1<=k,     b^k<=N,     k/X<=C_0

for any fixed bound C_0,

    M_J(k) asymp_{T,C_0} N k^(-3/2) exp(-I k).             (1)

Thus on every dyad [X,2X], (1) holds throughout 1<=k<=floor(log_b X), adjusting integer endpoints by an absolute constant. This improves the type-count polynomial factor of R83 for general b; for b=2 it establishes the matching upper bound.

The exact itinerary property used in R83 is worth retaining. Each word of length k is realized by exactly one residue class modulo b^k. Inductively, for a fixed length-k word, the starting residues differing by b^k j produce time-k values differing by (product a_i)j; as this product is a unit modulo b, exactly one refinement gives each next letter. Consequently every length-k word has between floor(N/b^k) and ceil(N/b^k) representatives in J. This is a statement about actual integer orbits, not a random choice of branch at each step.

Let S_j be the prefix sums of the slopes x_i in a word and let C=max_i c_i/a_i. By c_i>=0,

    all S_j>=0 for 1<=j<=k   ==>   tau(n)>k for all representatives n.

Conversely, on an actual surviving trajectory, T^j(n)>=n>=X for j=0,...,k. Since

    log(T(v)/v)=x_i+log(1+c_i/(a_i v)),     0<=log(1+c_i/(a_i v))<=C/X

at each pre-step state v, one has S_j>=-Cj/X for all j<=k. In particular its itinerary has min_{j<=k} S_j>=-A with A=Ck/X.

It suffices to give sharp uniform-word bounds. Under independent uniform letters let P_0 be the word law. Under the tilted independent letter law P_*, each letter i has probability exp(t_* x_i)/(b exp(psi(t_*))). The increment under P_* has mean zero, fixed positive variance sigma^2, and bounded absolute value. On entire words,

    dP_0/dP_*=exp(-I k-t_*S_k).                         (2)

We next prove the precise random-walk inequalities needed in (1); no lattice/nonlattice assumption is needed.

## 2. Elementary centered survival and concentration estimates

For any bounded, nondegenerate, mean-zero i.i.d. real increments, write B>=1 for an absolute bound. For each integer n>=1 and a>=0,

    P(min_{j<=n} S_j>=-a) <= C_B (1+a)/sqrt(n).           (3)

A proof: stop when S_j<-a or S_j>=sqrt(n). The stopped values, also at finite truncations, lie in [-a-B,sqrt(n)+B]. The martingales S_j and S_j^2-j sigma^2 give E S_{tau wedge N}=0 and, using (S+a+B)(sqrt(n)+B-S)>=0,

    E(tau wedge N) <= (a+B)(sqrt(n)+B)/sigma^2.

Hence E tau has the same bound and the original stopping time is finite almost surely. By bounded convergence E S_tau=0. The probability of upper exit is at most (a+B)/(sqrt(n)+a+B). Survival through n requires upper exit or tau>n; Markov's inequality proves (3). The same proof applies to the negated increments. The bound is allowed to exceed 1 when a is large.

The Berry--Esseen inequality, applicable because the increments have bounded support and positive variance, also gives

    sup_v P(S_n in [v,v+1]) <= C/sqrt(n),                 (4)
    P(0<=S_n<=A_0) >= c/sqrt(n)                          (5)

with some fixed A_0>0 chosen sufficiently large. To see (5), for large n the Gaussian interval probability between 0 and A_0/(sigma sqrt(n)) is asymptotic to A_0/(sigma sqrt(2 pi n)); choose A_0 to dominate twice the fixed Berry--Esseen error. For (4) take differences of the distribution-function bounds (slightly enlarge endpoints if there is an atom). We only need (5) for large n.

For the lower bound, every length-k word with S_k>=0 has a cyclic rotation with all partial sums nonnegative: start immediately after a minimum prefix sum among times 0,...,k-1. Before the wrap, the prefixes are bounded below by that minimum; after the wrap, the residual adds the nonnegative total S_k. The tilted product measure is invariant under rotations. Hence by (5),

    P_*(min S_j>=0, 0<=S_k<=A_0)
       >= k^(-1) P_*(0<=S_k<=A_0) >= c k^(-3/2).

Apply (2), whose endpoint factor is bounded below by exp(-t_* A_0) on this event. Thus

    P_0(min S_j>=0) >= c k^(-3/2) exp(-I k).             (6)

For the upper bound, fix a>=0. Partition the endpoint into half-open intervals [-a+l,-a+l+1), l=0,1,... . For k sufficiently large split the increments into three consecutive independent blocks of lengths each comparable to k. On the event min S_j>=-a and S_k in that interval:

* the first block survives above -a, probability at most C(1+a)/sqrt(k) by (3);
* reversing the last block, its partial sums of the ORIGINAL increments are S_k-S_{k-j}<=l+1; the negated reversed increments survive above -(l+1), probability at most C(l+2)/sqrt(k);
* given the first and last blocks, the sum of the middle block belongs to an interval of length one, probability at most C/sqrt(k) by (4).

The first and last requirements involve disjoint independent blocks, and the middle concentration is uniform in both end blocks. Multiplying these bounds and then (2), the probability under P_0 is at most

    C(1+a)(l+2) k^(-3/2) exp(-I k+t_*a-t_*l).

Summing l>=0 gives, uniformly in a>=0,

    P_0(min S_j>=-a)
       <= C(1+a)exp(t_*a) k^(-3/2) exp(-I k).            (7)

For bounded k enlarge constants (a purely expansive word proves positivity in (6)). This is also a useful standalone finite-alphabet theorem: the negative-drift survival probability is asymptotic in order to k^-3/2 exp(-I k). It uses a zero-mean tilt and true survival throughout the entire prefix, not only a final-time Chernoff tail. There is no periodic-span or Diophantine assumption on the logarithms.

## 3. Window precision and the exact scope of the entropy rate

For arbitrary N,k the itinerary counting and (6)--(7) give the absolute sandwich

    c b^k floor(N/b^k) k^-3/2 exp(-I k)
       <= M_J(k)
       <= C b^k ceil(N/b^k) (1+Ck/X) exp(t_* Ck/X)
                  k^-3/2 exp(-I k).                    (8)

If b^k<=N, the floor and ceil normalizers lie between N/2 and 2N. A bounded k/X then proves (1).

There is a sharper relative transfer below the final complete-CRT window. The slope product on a prefix of length j is an integer A_j divided by b^j. If S_j<0 then

    S_j=log(A_j/b^j) <= log(1-b^-j)<=-b^-j.

Consequently whenever Ck b^k<X, an actual surviving trajectory cannot have ANY negative slope prefix. In that range the actual survival condition is exactly the nonnegative slope-word condition, for every representative in J. In particular

    M_J(k)/N = P_0(min S_j>=0) (1+O(b^k/N))             (9)

when Ck b^k<X and b^k/N=o(1). If C=0, the equivalence has no such constraint. The relative error in (9) is for the rare event ITSELF: count only its residue classes, each with absolute rounding error <=1. This is stronger than applying generic total variation to a rare event. On dyads it applies up to log_b X-log_b log X minus a sufficiently large fixed constant for equality, with the relative rounding tending to zero there.

For comparison, the complete k-word distribution itself has exact total variation distance from the uniform word law as follows. Set B=b^k and write N=qB+r with 0<=r<B. Exactly r residues have q+1 representatives, the rest q. Hence

    TV= r(B-r)/(B N).                                 (10)

In particular TV<=B/(4N), and for N<B it is exactly 1-N/B. At depths much greater than log_b N, full-prefix uniformity is impossible, independently of whether the one-step negative log drift is correct.

For Collatz, use the accelerated map n/2 for even n and (3n+1)/2 for odd n. Here b=2 and

    theta=log(2)/log(3)=0.6309297535...,
    I=theta log(2theta)+(1-theta) log(2(1-theta))
       =0.0346881852...,
    I/log(2)=0.0500444728....

At k=floor(log_2 X), (1) therefore states the TRUE dyadic estimate

    #{X<=n<=2X:tau(n)>k}
       asymp X^(0.9499555271...)/(log X)^(3/2).          (11)

This is a many-positive-integer result. It neither supplies a divergent orbit nor bounds its existence away. Even an ideal transfer of the tilted survival rate would need

    I k >= log X - (3/2)loglog X + omega(1)

to make an O(X k^-3/2 exp(-I k)) upper bound less than 1. Since I<log b, this depth is past the full-word residue scale by a fixed multiplicative factor for every map satisfying the hypotheses. For accelerated Collatz the leading coefficient of log X is about 28.83, while the complete residue depth has coefficient 1/log 2=1.443.... By (10) the full uniform word TV there tends to 1. A hypothetical useful transfer at such depth MUST be on selected/stopped events, not the entire independent prefix law.

For every fixed k, (9) proves that the actual dyad law of tau>k converges to the random-walk survival law. That limiting stopping time is finite almost surely by (7), hence for uniform dyadic roots the limiting fraction of roots with tau=infinity is zero (take fixed k then k->infinity). More quantitatively (11) already implies a power-saving upper bound for that fraction in actual dyads. Truncated expectations E[min(tau,K_X)] converge to the finite model expectation when K_X->infinity and K_X<=floor(log_b X), by the uniform summable bound (1) and fixed-k convergence. This is strictly weaker than an untruncated expectation or universal stopping theorem: a single infinite tau in the window suffices to destroy the latter.

## 4. Almost-sure repair cannot erase isolated exceptions

R83's stopped-prefix coupling bound was for actual versus model conditional transitions on full observed prefixes, with a sum of conditional TV differences weighted by the probability of still being coupled. It generalizes immediately to arbitrary finite root windows: if the stopped actual/model event discrepancy is at most epsilon and the actual root count is N, a universal count-zero conclusion requires an actual upper mass STRICTLY below 1/N; a positive count conclusion requires an actual lower mass >0. Thus a positive certified model atom r requires error <r (e.g. o(r)); an a.s. repair model with exceptional mass 0 still requires error <1/N on actual uniform roots. Uncontrolled uncaptured tails must be included in those errors. Formula (10) sharply forbids one particular route to such precision, not a stopped/event-specific comparison.

There is an explicit deterministic integer countercontrol to the inference from limiting a.s. repair alone. Define F(n)=ceil(n/2) on positive integers, with target state 1. Every F orbit hits 1. Choose an arbitrary integer N0>=2, as large as desired, and define G to agree with F except

    G(N0)=N0,    G(2N0-1)=G(2N0)=1.

Every G orbit except N0 hits 1: for other states the map strictly decreases until 1 unless it enters N0, and both original preimages of N0 have been redirected. Thus G has exactly one nonrepairing actual root, despite its density-one repaired set and agreement with F on any prescribed finite initial range below N0.

The two maps have identical limiting distributions of every fixed finite itinerary statistic on uniformly sampled escaping dyads. To check stronger quantitative agreement, a root can have differing length-k trajectory only if its F trajectory visits the three modified states by time k-1. Since F has at most two preimages per state, there are at most 3 sum_{j<k}2^j such roots globally. Couple F and G at the same root; all full finite trajectories, and therefore all derived finite observations, differ with probability at most this count divided by N in any interval containing N roots. On escaping dyads the fixed-k difference is eventually identically zero. Nevertheless the universal theorem differs. N0 can be put beyond any finite checked base. This is a countercontrol to an INFERENCE from finite statistics, NOT a counterexample to Collatz: G is not the prescribed full-branch affine map, and here F has no expansive branch.

Almost-sure repair under an actual fixed probability measure assigning positive mass to EACH positive integer is a different assertion and would imply repair at every integer. An asymptotic density-one statement, limiting prefix law, or diffuse 2-adic law is not such a measure. The distinction from R83's 2-adic variable-window dual is that this countercontrol has a genuine isolated POSITIVE INTEGER exception and does not use a negative 2-adic orbit.

## 5. Consequence for common theory and the prime-history scope

The shared quantitative principle is finite-window observation plus certified stopping plus the correct error budget. In Collatz, universal descent on N actual roots requires an upper exception mass <1/N (then use strong induction beyond a verified finite base); local independent branch data only give (11) through their full-word range. In ATG, the finite-history descent argument is already exact: each nonterminal p>3 has composite D(p)=p-2e(p), whose prime factors are at least 5 and each <=(p+2)/5<p. The desired conclusion is **new genuine terminal pairs beyond any fixed cutoff**, not descent of every root. One requires a certified positive model atom and a strictly smaller actual comparison/false-positive error. For the R44-type full-A true-neighbor measures, the prime atom within the log-weighted model has natural scale S relative to a larger mass B, with S/B of order H/L when the opposite rough cutoff is a fixed power of log x. In the ordinary unweighted two-prime model it has density order 1/(log X)^2. These are rare-positive budgets, not the universal zero-exception budget 1/N. R82 shows in the same conditional prime-history comparison that precise one-corner moments, even with individual high parity information, can leave a signed joint error of the full natural prime scale. A transfer only at absolute o(1) density, including almost-sure paired repair in a limiting model, is insufficient on the prime side too.

The concrete improvement here is the genuine sharp stopping-time rate (1), its rare-event relative regime (9), and the exact support loss (10). They articulate why the common observation/transport machinery needs new global arithmetic input, but do not prove such input, do not assume infinitely many twins, and do not establish an implication in either conjectural direction.
