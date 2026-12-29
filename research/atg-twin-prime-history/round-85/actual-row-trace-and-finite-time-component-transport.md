# R85: actual dyadic Hilbert row-trace decay and finite-time coalescence transport

The two systems are the true branching prime history and ordinary deterministic Collatz (with its one-division acceleration where explicitly stated). We obtain direct estimates on actual rows and actual integer trajectories. The estimates distinguish averaged arrival from pointwise or essential-norm arrival; none proves a new twin endpoint, nor assumes ordinary Collatz convergence.

Inputs for the prime part: the exact weighted nonterminal Hilbert operator of R84, and the usual fixed-dimensional Selberg upper-bound sieve for distinct integer affine prime forms on an interval (with squarefree-modulus root counts and bounded-dimensional sieve weights). The bounds below use this standard upper sieve only, not an unproved asymptotic for simultaneous primes. Inputs for the Collatz part: the independently reviewed R83 paired affine finite-repair theorem, R84 lead fixed S-unit affine-pair dichotomy and quantitative component homogeneity, and R84 sieve sharp finite-observation stopping tail. These are actual integer results with the previously specified scopes, not independent parity assumptions about an infinite positive trajectory.

## 1. Genuine inverse prime chains have distinct affine prime forms

For six-unit n put e(n)=+1 if n=1 mod6, -1 otherwise, and u(n)=e(n)n. Let q>3 be prime. For an actual parent p which is nonterminal and has q|D(p), put a=D(p)/q. We have a>=5 and (a,6)=1. The sign of p is determined by e(p)=-e(a)e(q), since D(p)=p-2e(p) has residue -e(p) mod6. Thus there is at most ONE possible parent for given (q,a), and its signed value obeys

                     u(p)=2-u(a)u(q).                          (1)

This improves the harmless factor two in the R84 elementary row bounds. For fixed inverse cofactor vector a_1,...,a_k, and with starting q in either six-unit sign class, define the affine forms in signed starting variable r=u(q),

                   F_0(r)=r, F_i(r)=2-u(a_i)F_(i-1)(r).

Every actual inverse chain of this type ending forward at q must have all |F_i(r)| true primes, and the prescribed intermediate nonterminal statuses and exact valuations. Conversely we only use these prime forms as an upper test, never assert all their prime values automatically give every required status.

The forms F_i have pairwise different real roots. Indeed for i<j write F_j=A F_i+B. The constant B is twice a signed sum of the successive suffix products of u(a_l), including the empty product 1. Their magnitudes grow by at least five from term to term, hence the largest term strictly exceeds the sum of the others (and for j=i+1 the constant is 2). Thus B!=0, giving distinct roots. If q is additionally a genuine terminal, its mate has signed value 2-r; this is one more distinct-root affine prime test. The root r=2 cannot be a root of any F_i because F_0(2)=2 and the recurrence gives |F_i(2)|>=5|F_(i-1)(2)|-2, increasing beyond 2. These arguments hold for arbitrary fixed signs and six-unit cofactors and do not discard a true shared arithmetic row.

## 2. An actual squared Hilbert row trace, not just an essential-norm upper

On the true nonterminal prime set N, retain the R84 log-share transfer Q killed at all genuine terminals. Use the diagonal weight w(p)=p^s, s>1/2. Give also the true terminal coordinates this same height weight, and write B for the one-step exit block from N to actual terminal primes. This is the actual log-share kernel restricted to terminal outputs, not the full arrival operator. The two Hilbert spaces include their own actual rows.

For Y large put L=log Y. Let E_Y denote projection onto output labels in (Y,2Y], intersected with the appropriate nonterminal or terminal set. We prove for each separately fixed k>=1

    || E_Y Q^k ||_HS²             <<_(s,k) Y / L^(k+1),
    || E_Y B Q^(k-1) ||_HS²       <<_(s,k) Y / L^(k+2).           (2)

The Hilbert--Schmidt norm here is of the genuine weighted operator, with every possible parent column included, over just the stated output dyad. In particular dividing by the number of ALL primes in the dyad gives O(L^-k) and O(L^(-k-1)) respectively. We do not divide the second estimate by a hypothetical positive terminal count.

**Truncation in the true cofactors.** Let Q_A,B_A keep only actual edges with a<=A. The row Cauchy proof of R84 applies to both blocks, using (1)'s unique sign, giving

              ||Q-Q_A||², ||B-B_A||²
                        <= Σ_(a>A, (a,6)=1) (a-2/5)^(-2s).

Both blocks are bounded since s>1/2. By telescoping products in operator norm,

    ||Q^k-Q_A^k||, ||B Q^(k-1)-B_A Q_A^(k-1)||
                         <<_(s,k) A^(1/2-s).                    (3)

Take A=L^D with D fixed sufficiently large depending on s,k. Since E_Y has dimension O(Y/L), the squared Hilbert--Schmidt error in either product is O_(s,k)(Y/L * A^(1-2s)). Choose D so it is at most Y/L^(k+2). This error uses the same true operator and the omitted physical cofactor edges, not an independent large-factor average.

For a true retained length-k chain ending at q in the output dyad, all intermediate and starting labels are >=q. For large Y we have Y>A²+2. At every such label there is at most one retained child, of multiplicity one: two retained factors each >=D(p)/A (or one repeated retained factor) would force D(p)<=A². Consequently in each fixed output row there are no two distinct retained paths from the same start column. The squared row norm is exactly the sum of squared actual path coefficients. Each path with cofactor vector (a_i) has coefficient at most C_(s,k) ∏ a_i^-s: log-share factors are <=1 and q/p for each step is <=1/(a_i-2/5)<=C/a_i. This bound holds for both products in (2).

**Sieve on the actual ending prime.** For a fixed vector (a_i), count possible prime output q in (Y,2Y] by the k+1 distinct-root forms of §1, or by the k+2 forms including the mate in the terminal case. Work in both possible starting sign classes, or ignore the mod6 restriction for an upper bound on each sign. All |F_i(±q)| grow at least as 4^i q along the inverse orientation, so they are nonzero and bigger than all small sieve primes for large Y. The same is true of |2-r| at q~Y. The discriminant product Delta consisting of the nonzero leading coefficients and pairwise resultants of the forms is a nonzero integer of size at most (C_k∏ a_i)^(C_k). A fixed prime divisor of all coefficients of any form gives no large-prime solutions in our range (the fixed coefficients are at most a fixed power of L). Likewise a local obstruction covering all residue classes modulo a small prime gives none once the forms are larger than that prime.

In every other case the standard fixed-r-dimensional upper-bound sieve gives, for r=k+1 or k+2 distinct forms in this interval, the upper

           C_r Y / L^r * ∏_(ell|Delta)(1+O_r(1/ell)).             (4)

The product can be bounded by C_r(1+log log(3|Delta|))^(C_r). For clarity on uniformity: outside the primes dividing Delta the product form has exactly r distinct roots mod ell. At the remaining primes the number is <=r, unless all coefficients of a form vanish, which was already treated. The local multiplier in (4) bounds the resulting relative sieve density. At a squarefree test modulus d root counting has absolute rounding error <=r^omega(d), by CRT, independent of the affine coefficients. Taking a sufficiently small fixed power sieve level in Y (depending only on r) makes the standard bounded-dimensional Selberg remainder polynomially smaller than Y/L^r. This is precisely the usual upper-sieve application with variable polylogarithmic coefficients, and uses no uniform prime tuple lower. Nonprimitive forms with no large-prime solution were removed, and the finite small-prime factors are included in the constant.

Sum (4) against ∏ a_i^-2s over all retained vectors, allowing all integers a_i>=5 coprime to 6. The singular product is harmless in this sum: for any fixed epsilon>0 its bound is at most C_(k,epsilon)∏ a_i^epsilon, and choose epsilon<2s-1. The resulting multiple series converges since k is fixed. Thus the squared true row-trace upper for the retained operators is C_(s,k) Y/L^r, and (3) proves (2). No allocation of the same true start to different cofactor paths was counted when squaring; the physical uniqueness on the truncated high block was essential. The estimates do not assert a growing-k bound uniform in sieve dimension.

For s>=1 the R84 explicit strict bound ||Q||<1 holds. The genuine first-arrival map into all actual terminal primes, from nonterminal sources, is R=B(I-Q)^-1. The probability of arrival is one at each start because the true nonterminal height decreases, but the distribution and number of endpoints remain unknown. Using the ideal property of Hilbert--Schmidt norm, (2) for k=1 gives

                   ||E_Y R||_HS² <<_s Y/L³.                     (5)

This bound needs no growing-depth sieve estimate: multiply E_Y B on the right by the single bounded true resolvent. On the terminal subspace the full cycle-average map J_C averages each actual two-cycle. With the power weights q^s, the mate weights are uniformly comparable, so J_C is uniformly bounded and the output dyad only uses terminal input labels in (Y-2,2Y+2]. The same trace bound (5) holds for E_Y J_C R. The terminal-input part E_Y J_C has squared Hilbert--Schmidt norm O_s(Y/L²), by the ordinary two-prime upper sieve applied to genuine pairs (with the harmless shift of endpoints). Therefore the full initial-arrival Cesaro projection of R83, now in these power coordinates, satisfies

                     ||E_Y Pi||_HS² <<_s Y/L².                 (6)

Its squared row-trace per ordinary prime tends to zero. This is an unconditional averaged upper even if twins are infinite. In the latter case Pi still has essential norm at least one: choose mutually orthogonal unit fixed vectors on distinct actual two-cycles, so every compact perturbation vanishes on this weak-null sequence. If twins are finite, Pi has finite rank instead. Thus (2)--(6) are genuine analytic decay at the actual arrival scale but do not substitute for a positive infinite-rank lower; a sparse sequence of terminal rows remains entirely possible. Nor are these upper estimates a signed discrepancy for the original R82 live/live Type II mixed carrier.

## 3. Exact finite CRT inverse-chain domination and its remaining formal-cycle obstruction

For s>1/2 and fixed odd modulus M coprime to 6 consider only unit residues r in Z/MZ. Define the finite nonnegative matrix T_M, acting on functions of r, by

 (T_M f)(r)= Σ_(a>=5,(a,6)=1)
                a^-2s 1_(2-u(a)r is a unit mod M) f(2-u(a)r).

The sum converges. The row meaning is inverse physical step (1) with its squared limiting height coefficient. Every actual retained chain in (6) of R84, with ending prime q tending to infinity and fixed A,k, passes these residue gates at all its vertices. The finite-cofactor formula of R84 therefore implies, for every fixed k,

              ||Q^k||_ess² <= max_r (T_M^k 1)(r),

first bounding the fixed-A limsup and then letting A increase. For this finite nonnegative matrix the maximum row-sum is its infinity-operator norm. Taking kth roots yields

                         r_ess(Q)^2 <= r(T_M).                  (7)

This gives a computable actual upper refinement of the cofactor series, including simultaneous restrictions on all intermediate signed values. For a terminal output gate one can restrict the starting r to 2-r also unit, as in §1, but no such local test may be used to declare an arbitrary unit-state q actually terminal.

There is a clean uniform limitation. For every such M, a=5 gives the map r -> 2+5r. The residue r=-1/2 (the inverse of 2 exists) is a unit fixed point, so the positive matrix has a self-loop of weight 5^-2s at that row. In particular r(T_M)>=5^-2s, even as the finite gate set is enlarged arbitrarily. This is not a genuine prime chain assertion. Even the initial mate test is passed by this state when 5 does not divide M, since 2-r=5/2; when M includes 5 it is not passed, as it should be. The cofactor a=7 instead gives r->2-7r, with unit fixed point r=1/4 and mate residue 7/4 (passes unless 7|M). These examples clarify why a formal residue loop or its spectral weight is not an actual arithmetic cycle or a true endpoint supply. Inequality (7) is one-way; (2)'s sparse average actual support can coexist with such invariant formal rows.

## 4. From actual component homogeneity to finite-time terminal-arrival transport

Use the accelerated ordinary Collatz map T(n)=n/2 if even and (3n+1)/2 if odd. Each step is one or two required raw ordinary steps; the eventual component is unchanged. The R83/R84 finite affine-pair theorem says that each of the fixed pairs n, j n+i (j=2 or 3 and 0<=i<j) has an actual common forward point at possibly different accelerated times <=C log X except on O(X epsilon_X) integers in any containing fixed compact height range proportional to X, where

                  L=log X, H=log L, epsilon_X=sqrt(H/L).

This includes the exact 2n pairing; its inverse interpretation uses the same pairs. The finite times and exceptional counts are the actual R83/R84 certificates, not a conclusion from eventual equivalence alone.

We strengthen the R84 lead component-profile theorem. For any two fixed proportional windows J_1=[a,b], J_2=[c,d] in (0,infinity), choose K=K(X)->infinity such that K epsilon_X->0. There is a coupling of uniform *actual integer* starts n_i in X J_i for which, outside probability

                  delta_X << sqrt(K epsilon_X+1/log K),          (8)

the raw ordinary orbits of n_1,n_2 meet at (possibly unequal) times at most T_*=C K L. For instance K=floor(L^(1/4)) gives delta_X=O(H^-1/2) and T_*=O(L^(5/4)).

**Construction.** We use the R84 elementary S-unit multiplier approximation, in exactly its bounded-intermediate range: every multiplier r in a fixed compact positive range has a word in 2,3 and their inverses of length <=K, all intermediate multipliers in a fixed compact positive range, with final s satisfying |s-r|<<1/log K. This follows from the pigeonhole approximation to log_2 3 and the elementary exponential lower for a nonzero difference of 3^q and 2^p; order each near-identity word's log increments with alternating signs to keep partial products bounded. No approximation theorem on the variable observable is required.

Take reference t uniform in [1,1+zeta], with zeta>0 small. For each such word, at intermediate multiplier s_j use the genuine integer x_j=floor(X s_j t). Consecutive x_j are a dilation pair jx+i or its reverse, for j=2 or 3. Each earlier integer involved in the exceptional test has probability O(1/(zeta X)) per integer (t is uniform and the intermediate multipliers stay compact). Thus the total probability that any elementary affine certificate is missing is O(K epsilon_X/zeta), by the same actual finite-repair counts. Transitivity here is quantitative: if f^a(x)=f^b(y) and f^c(y)=f^d(z), advance both shared y trajectories to time max(b,c); the resulting x and z joining times are <=a+c and <=d+b respectively. Inductively every successful word joins its start to its finish within the sum of the individual time bounds, <=C K L (absorb the raw factor two).

Partition each fixed window into geometric subintervals r[1,1+zeta] of ratio 1+zeta, leaving remainder O(zeta) in length. In each window choose a subinterval with probability proportional to its length, independent of the common t. On a full subinterval approximate r by the above multiplier word ending at s, and use floor(X s t) as the coupled candidate. Its distribution can be coupled to the exact uniform integer on the prescribed subinterval with extra failure O(1/(zeta log K)+1/(zeta X)), by the symmetric difference of the corresponding real intervals and the at-most-one-integer endpoint rounding errors. On the small remainder use the required uniform distribution separately. Thus both integer marginals can be made exactly uniform on their windows. Except for the union of the two error sets, each final n_i genuinely coalesces with the same reference floor(X t) within O(K L), so they coalesce with one another within O(K L) too. The failure probability is O(zeta+(K epsilon_X+1/log K+1/X)/zeta). Choose zeta comparable to the square root in (8). This proves the claimed positive finite-time coupling on actual integer starts.

**Arrival consequence.** Fix any set C which is a union of genuine ordinary terminal cycles (the known cycle alone is allowed), and let tau_C be actual first arrival (infinity if none). Let r_C(n) denote the terminal-cycle label upon arrival. Along a successful coupling in (8), either both starts eventually arrive in C with the same cycle label, or neither does. If both arrive, their arrival times differ by at most T_*: if the merge precedes both arrivals, the subsequent same path fixes their difference, and if one has already arrived, the common point lies in the forward-invariant C, so both times are <=T_*. Consequently the actual window-averaged arrival CDFs satisfy, in both directions,

       Pr_(J1)(tau_C<=t) <= Pr_(J2)(tau_C<=t+T_*)+delta_X.       (9)

The same argument allows restricting to any chosen subset of cycles. For 0<z<1 define the actual averaged Abel entrance vector on cycle labels

       F_(X;J)(z) = E_(n uniformly from X J)
                     [ z^tau_C(n) 1_(tau_C<infinity) e_(r_C(n)) ].

Then the following bound holds uniformly over the same true C and z:

       ||F_(X;J1)(z)-F_(X;J2)(z)||_1
                         <=2 delta_X+(1-z) T_*.                 (10)

Indeed on a successful coupling the cycles agree, and |z^a-z^b|<=(1-z)|a-b|. On failure both vectors have l1 norm at most one. These are actual finite-time comparison bounds, improving a statement about component-class frequencies alone. They do not assert that either true arrival mass is one. Also an asynchronous merge is not a same-clock identity: we use cycle labels, not a claimed equality of exact phases.

There is a local matrix version with the same finite certificates. On a dyad of N actual consecutive starts, let A_X map its standard unit column at n to N^-1/2 e_(component(n)); the target includes all actual eventual-orbit components, not just known cycles. Partition the starts into consecutive blocks of length at most J (last block possibly shorter), and let P_J be the orthogonal projection onto constant vectors on these blocks. A block whose adjacent pairs all have the R83/R84 finite affine certificate has exactly one true component label. The squared Frobenius discrepancy on that block is zero. Every other block contains at least one of O(N epsilon_X) exceptional adjacent pairs, and its squared discrepancy is at most its size divided by N. Therefore

               ||A_X(I-P_J)||_HS² << J epsilon_X,
               rank(P_J) <= ceil(N/J).                           (11)

For the matrix of actual Abel entrance vectors to cycle labels with the same normalization, on a successful block the endpoints coalesce within O(J L) by actual finite-time transitivity, and their arrival vectors differ by at most O((1-z)J L). The same within-block subtraction then has squared Hilbert--Schmidt upper O(J epsilon_X+((1-z)J L)^2). These are bounded physical row/column compressions on the true consecutive integers; they involve no change of the transition map, no chosen terminal labels attached to successful blocks, and no inference that all components are one. In particular with J->infinity and J epsilon_X->0 the component dictionary can have an o(N)-rank approximation in normalized Frobenius norm even with an unknown sparse exceptional component.

## 5. True first-record averaged missing mass and a finite stopped renewal

Choose a fixed 0<eta<1 and the accelerated first-record time tau_eta defined by the first genuine T^j(n)<=eta n, allowing infinity. Any checked fixed base/known terminal range lies below eta X for large X. The R84 sharp actual non-descent theorem extends to this fixed factor:

     #{n in (X,2X]: tau_eta(n)>k}
            asymp_eta X k^(-3/2) exp(-I k),
                     1<=k<=floor(log_2 X),                     (12)

where I is the same accelerated Collatz tilted slope rate of that theorem. Its proof only changes the barrier constant. Along a surviving actual prefix all values before its stopping are >=eta X; the prefix log-slope sum is >=log eta - O(k/(eta X)). A word with all prefix slope sums nonnegative still forces survival for every representative, since the affine intercepts are nonnegative. Apply the R84 sharp tilted survival upper with this bounded barrier and its identical nonnegative-prefix lower; use its true complete residue counts. Thus no random approximation beyond the proved full residue depth is being used. In particular k=floor(log_2 X) gives a proportion of unresolved accelerated attempts of order X^(-I/log2)/L^(3/2), with I/log2=0.0500444728... . For the raw integer first-record time, its survival at 2k is bounded above by accelerated survival at k, which in turn is bounded above by raw survival at k. This conversion uses the fact that the intervening raw odd-step value increases; a lower crossing occurs at a completed halving. These are quantitative averaged missing-mass bounds for the R84 record scheme on dyads, not a uniform zero-exception estimate.

One can even recover a precise stopped one-step renewal on actual component and arrival averages without supposing that the true record outputs are independent or uniformly distributed.

Choose eta not equal to any 3^a/2^j, and fix a truncation k before letting X tend to infinity. Let W_k be the finite collection of length-j<=k complete parity words of the accelerated map whose first downward slope crossing of eta occurs at j. The words are prefix-free. Put lambda_w=3^a/2^j for the stopping word; then eta/2<lambda_w<eta. For each such fixed word its exact affine prefix intercepts stay O_k(1), and no slope equality at eta can occur; consequently for all sufficiently large actual starts the event of first crossing eta by k is exactly the slope-word event on its actual residue cylinder. Each word has probability 2^-j+O(1/X) among the dyadic starts by the exact residue bijection. The total missing mass is r_k+O_k(1/X), where r_k is the uniform-word no-crossing probability, bounded by C_eta k^-3/2 exp(-I k).

Conditional on such an actual word, n=r+2^j t with t in a complete interval of integers, and its genuine record output is

                         y=3^a t+b_w.

The output lies in a single actual residue progression of step 3^a across the interval [lambda_w X,2lambda_w X] up to O_k(1) endpoints. Independently choose d uniformly from 0,...,3^a-1 and set y'=y+d. This has distribution uniform on an ordinary integer interval matching the lower proportional window up to O_k(1) endpoints; correct any negligible endpoint discrepancy by coupling. For the same physical t, y and y+d have the SAME affine slope. By R84 fixed-pair finite repair they actually coalesce within O_k(log X) accelerated steps except on O_k(epsilon_X) fraction, uniformly over the finitely many words and d (each word has its fixed positive cylinder density). This is why a conditional uniform lower-window distribution on *terminal labels and time-discounted values* is valid here; the underlying raw record output itself is not uniform.

Fix C a bounded collection of genuine terminal cycles, and use accelerated arrival time in F_X(z)=F_(X;[1,2])(z). For large X no pre-record start on these stopping words can enter C before the recorded crossing: before crossing the height exceeds eta n, and the crossing output itself has polynomial height. Thus its arrival time is precisely j plus the genuine arrival time from y, if finite. Apply the actual coupling bound of the previous paragraph to the arrival from y and from y', using the same cycle label and time-discount argument as (10). Restore true word masses. We obtain the vector renewal estimate

 F_X(z) = Σ_(w in W_k) 2^(-|w|) z^|w| F_(lambda_w X)(z) + error,

      ||error||_1 <= C r_k + C_k epsilon_X + C_k(1-z)log X.     (13)

The O_k(1/X) endpoints are absorbed. This formula is for a separately fixed finite k; then the true word rare tail r_k can be made small. It is not an assertion of full-depth uniform parity on arbitrary conditioned trajectories, nor a simultaneous growing-k estimate. It preserves the actual terminal labels rather than coupling only height statistics. The direct no-record count (12) shows why ignoring the unresolved roots is not allowed: at the complete CRT depth there are still a power of actual starts whose accelerated record is not yet known.

The renewal comparison (13) and finite-window transport (8)--(11) make the common arrival theory quantitative on actual sampled integers. They are consistent with a constant nontrivial or even escaping component distribution; proving arrival of each integer in the particular known cycle would need an additional pointwise/tightness or sufficiently summable multiscale input. On the prime side, the exact row-trace (2) and arrival upper (5)--(6) show that every fixed finite-cofactor high-history level is averaged sparse, while (7) gives a finite residue upper whose formal loops do not certify genuine primes. Neither averaging result decides the missing rare true endpoint supply or the original live/live signed twin comparison. These conclusions retain the genuinely deterministic and genuinely branching histories, respectively.
