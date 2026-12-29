# R84: common record-jump certificates, regular-variation obstructions, and actual Hilbert chain pressure

This continues R83, using the literal log-share prime kernel and the literal deterministic *ordinary* Collatz kernel. We distinguish the boundedness of the raw operator, genuine essential spectrum, and the completeness of actual accelerated record transitions. We also distinguish the prime nonterminal block from a kernel killed on an arbitrarily prescribed *finite* terminal palette. The new results do not assume either conjecture, do not replace ordinary parity by relaxed moves, and do not solve either conjecture.

## 1. Raw ordinary Collatz: any subpower distortion of a height power still fails

Let Q be killed on the known ordinary Collatz cycle {1,2,4}, and let the diagonal Hilbert norm be ||u||_w²=Σ w(n)²|u_n|², with every w(n)>0 finite. In this subsection, suppose Q is bounded in this norm; failure of boundedness itself rules out the R83 contraction certificate. No embedding in l1 is needed for the following obstruction.

Suppose

                 log w(n) = s log n + o(log n)                   (1)

for a fixed real s. The o condition is pointwise at infinity (thus uniform beyond a sufficiently large integer). This is more general than a comparable height power, and does not impose regularity of adjacent weight ratios. We have, for every fixed positive integer m,

       ||Q^m||_ess >= max{ 2^(-s m), (3/2)^(s m/2) }.             (2)

Here ||.||_ess means the distance to compact operators. Consequently r_ess(Q) is at least max{2^-s,(3/2)^(s/2)}>=1. In particular a strict spectral-radius gap cannot be established on any weight of (1), even if the ordinary Collatz conjecture is true.

Proof: take the genuine descending even path from x_0=2^k b to x_k=b, choosing b>=5 odd with b->infinity and log b=o(k). Take k through multiples of m. Every vertex survives the killed kernel throughout this path. By (1),

       log(w(x_k)/w(x_0)) = -s k log 2 + o(k).

Partition into consecutive disjoint m-step segments. The sum of the segment log-ratios telescopes, so one segment has log-ratio at least -s m log 2+o(1). Its start n tends to infinity. The unit vector e_n/w(n) is weak-null along such starts and Q^m sends it to the actual single vertex reached at the chosen end, with norm exactly the weight ratio. Every compact operator sends these unit vectors to zero in norm. This gives the first bound in (2).

For the increasing family use the R83 genuine ordinary Collatz path n_h=2^(k+1-h)3^h b-1 for 0<=h<=k, with the intervening even point 2n_(h+1) between n_h and n_(h+1). Every odd node is odd, and 3n_h+1=2n_(h+1); thus both raw steps are required by ordinary parity. All labels, including the intermediate ones, are distinct, above four, and n_k/n_0=(3/2)^k(1+o(1)). Again take b->infinity with log b=o(k), and 2k a multiple of m. The total 2k-step log-weight ratio is s k log(3/2)+o(k). Partition the *raw* path into m-step segments and repeat the preceding argument. This proves the second bound. The essential spectral-radius formula in the Calkin algebra gives the claimed r_ess lower.

A bounded spectral-radius gap on an arbitrary diagonal weight would impose quantitative violations of (1). Indeed r(Q)<1 gives ||Q^j||<=C rho^j for a fixed rho<1. Write d(n)=w(n)/n^s, now without assuming (1). The endpoints of the above descending and increasing paths then force respectively

     log(d(2^k b)/d(b)) >= k(-log rho-s log 2)-log C,
     log(d(n_0)/d(n_k)) >= k(-2log rho+s log(3/2))-log C+o(1).

At least one of the two coefficients per raw step is >=-log rho>0, for every real s. In particular the necessary distortion accumulates exponentially in actual path length, on endpoints of log-height O(k) when b is chosen as above. Arbitrary bounded residue corrections or uniform subpower corrections cannot achieve it. This argument is a norm/essential-radius obstruction, not an assertion that every individual circle is in the essential approximate spectrum for irregular weights.

There is an additional precise conclusion for regularly varying w of index s, in the usual positive-function sense (a sequence can be the restriction of such a weight, with the standard uniform convergence on compact subsets of positive scale ratios). Such weights satisfy (1), but also allow all exact essential approximate circles of R83:

                 |z|=2^-s and |z|=(3/2)^(s/2).                  (3)

For a fixed tower length k, let b grow sufficiently large. Uniform convergence of w(t n)/w(n) to t^s over the finitely bounded ratio range of this tower makes every w(x_j)/w(x_0) comparable to (x_j/x_0)^s with, say, factors 1/2 and 2, also at the final raw image. In the increasing tower the odd/even ratios differ from (3/2)^(j/2) by bounded absolute factors, and in the descending tower the ratios are exactly 2^-j. This is done *after* choosing each finite k, so no uniform estimate over unbounded t is asserted. At a z of the corresponding radius, put u=Σ_{j=0}^m sin(π(j+1)/(m+2)) z^-j e_(x_j), where m is that raw path length. The sine coefficients have squared norm ≍m and sum of squared adjacent differences including zero-endpoint differences O(1/m). The weighted amplitudes are comparable to w(x_0) throughout. Thus ||(Q-z)u||/||u||=O_s(1/m); by choosing the successive bottoms large the normalized vectors are weak-null. The Fredholm lower bound on the complement of a finite-dimensional kernel contradicts such a sequence, proving (3). For the finite path-only compressed matrices the same estimate holds although the matrices are nilpotent (their last image is not an earlier vertex, or is killed). This retains the genuine finite pseudospectral contrast without inferring actual returns.

## 2. Actual prime Hilbert weights: a sharp useful range and a different obstruction

Use the actual nonterminal prime set N={p>3: D(p) composite}, where D(p)=p-2e(p) with the genuine six-unit sign. Let Q be the literal log-share transfer, killed on entering ANY terminal cycle, restricted to N:

                   Q_qp = v_q(D(p)) log q/log D(p).

Its columns sum at most one; the remainder goes to actual terminal children, not an artificial allocation. The weights below are on this nonterminal block alone. If instead killing on a finite palette omits terminal cycles, their actual two-cycles remain; they cannot be removed by this calculation.

For w(p)=p^s, s>1/2, the following explicit bound holds on this Hilbert space:

                   ||Q||² <= 2 Σ_(a>=5) (a-2/5)^(-2s).          (4)

In fact, in orthonormal coordinates put K_qp=Q_qp(q/p)^s. By weighted Cauchy in each row,

   |Σ_p K_qp v_p|² <= [Σ_p Q_qp (q/p)^(2s)] [Σ_p Q_qp |v_p|²].

Sum over q and use the column mass bound. Every actual parent of q has p=a q+2e(p), a=D(p)/q>=5 since D(p) is composite and its smallest possible prime factor is five. There are at most two p per a. Since q>=5, q/p<=1/(a-2/5), proving (4) without a prime independence assumption. In particular for s=1 the right side is at most 2[(4.6)^-2+(4.6)^-1]<0.53, so a strict gap is already supplied by an entirely explicit fixed Hilbert weight (and it embeds in l1). The estimate and the actual finite descent are unconditional; the latter does not depend on knowing the full terminal palette.

Conversely no weight satisfying log w(p)=s log p+o(log p), s<1/2, can even make this same full nonterminal Q bounded. Fix the actual nonterminal q=23 (D(q)=25). Infinitely many genuine large p in the reduced progression p=1 mod6, p=2 mod q have q|D(p), and D(p)>q implies p is nonterminal. Their orthonormal-coordinate row entries at q are >=c_q/[w(p) log p]. The squared row sum diverges: choose epsilon>0 with 2s+epsilon<1 and compare p^(-2s-epsilon)/(log p)^2 >=1/p eventually, using divergence of the prime reciprocal sum in a fixed reduced progression. A coordinate functional of a bounded Hilbert operator must have finite squared row norm, contradiction. This rules out in particular all logs and all subpower weights for the full prime Q, irrespective of slow variation. It is a many-parent row obstruction, not forward survival or an infinite number of cycles.

For a regularly varying w of index s>1/2 the positive conclusion extends to boundedness by the usual Potter bound: for large p,q with p>=q, w(q)/w(p)<=C (q/p)^(s-epsilon) for 0<epsilon<s-1/2. Rows at finitely many small q are also bounded by the same power comparison at infinity, and the finitely many small p are finite-support columns. On a large-lower-height compression the constant can be taken 1+epsilon, by the asymptotic Potter estimate, and the same above proof bounds the squared tail norm by (1+epsilon)^2 times the sum in (4) with exponent s-epsilon. Thus for s>=1, choosing a sufficiently large height cutoff produces a strict gap on the high-to-high block. The low nonterminal block is finite nilpotent, because every true edge decreases p; the full operator is bounded triangular across this cutoff, with bounded high-to-low coupling. Its spectral radius is therefore less than one. We have not claimed uniform operator norm less than one for arbitrary finite low-weight distortions. The borderline s=1/2 is not settled by these bounds.

This sharply distinguishes the raw prime and raw ordinary Collatz transfers: natural positive powers can contract the first killed nonterminal block, while (2) excludes every such height weight for the second. It does not distinguish finite from infinite actual terminal multiplicity in the first block because all its genuine terminal cycles were killed.

## 3. Exact essential Hilbert chain pressure (a true fixed-cofactor statistic)

Continue with the prime nonterminal block at the exact power weight s>1/2. Retain only edges with actual cofactor a=D(p)/q<=A, calling the resulting operator Q_A. From the row estimate (4), applied to the same true rows,

            ||Q-Q_A||² <= 2 Σ_(a>A) (a-2/5)^(-2s) -> 0.        (5)

For fixed A and all sufficiently large p, at most one eligible true child survives this edge restriction and that child has exponent one. Indeed two distinct children each >=D(p)/A would have product <=D(p), giving D(p)<=A²; a repeated eligible q similarly gives D(p)<=A². This is an integer restriction, not a probabilistic uniqueness assertion.

For fixed depth k and A, remove the finitely many columns where the starting height is low enough that an intermediate retained vertex can have D(p)<=A². This is finite since along a retained edge q>=(p-2)/A and k is fixed. Each remaining column of Q_A^k then has at most one output, from its unique genuine retained chain, and different output rows have disjoint column supports. Such an operator's squared norm is the supremum over the squared row norms (by disjointness and Cauchy, with exact equality approached on one row). Removing finitely many output rows is finite-rank; their complement norm is the supremum over the remaining row norms. Conversely the normalized row-dual vectors, along rows tending to infinity with large row norm, are weak-null: the supports are disjoint, or just note all actual parents of q are >q. Compact operators vanish on them. This proves equality for the essential norm.

For a fixed retained depth-k inverse chain ending at q in N, put a_j=D(p_(j-1))/p_j for p_k=q. Its product of log-share coefficients tends to 1 as q->infinity, uniformly over all such chains for fixed A,k, because each factor is log p_j/log(a_j p_j), with 5<=a_j<=A. The total height ratio tends uniformly to 1/(∏ a_j) along the same chain. There are at most (2A)^k possible inverse choices, each tested on actual prime labels and actual nonterminal membership. Hence

 ||Q_A^k||_ess² =
   limsup_(q in N, q->infinity)
       Σ_(true retained k-paths ending q) (a_1 ... a_k)^(-2s). (6)

A nonexistent path contributes zero. Formula (5), boundedness and telescoping powers imply norm convergence Q_A^k->Q^k for each fixed k. The essential norm is Lipschitz for operator norm, so

 ||Q^k||_ess² =
   lim_(A->infinity) limsup_(q in N, q->infinity)
       Σ_(true retained k-paths ending q) (a_1 ... a_k)^(-2s). (7)

The inner terms increase with A, but their order of limits is as stated, not interchanged. The essential spectral radius is obtained by the limit of the right side to the power 1/(2k) as k->infinity. This is a squared weighted inverse-chain sum rather than the max single-chain expression for the earlier weighted l1 transfer.

For example Q is compact exactly when for every fixed A there are only finitely many actual edges between nonterminals with cofactor a<=A. If that holds every Q_A has finite rank and (5) applies. Conversely infinitely many bounded-cofactor edges force infinitely many large output q (only finitely many p for a given q and bounded A), so (6) at k=1 is strictly positive. This is an exact arithmetic condition about bounded-cofactor simultaneous primes and nonterminal membership; we have not proved such an infinitude or its negation. It is also not a twin-prime criterion on its own. The nonterminal block does not include twin pair cycles.

## 4. Near-full actual unary histories and the allowable support of a tower claim

The R79 lead near-full single-join comparison (\`near-full-join-common-singular-factor.md\`, equations (3),(4)) works for an outer h consisting of one actual large prime as well as a product: at scale V, for any fixed inverse-log accuracy, all but O(V L^-A) underlying h have ≫Y_0/(L H) genuine marker-parent options p=a h+2, where L=log V, H=log L, Y_0=L^D0, and a is a product of the genuine polylog-sized small marker primes. Take its nonempty marker setup, with a>1. Then for h=q an actual prime the parent p is genuinely nonterminal, has q once as its only polynomial-height child, and has log p=log q+O(H). We use the already established near-full comparison and its external Hughes/GRH inputs, not a claim of independently rebuilding them.

It can be iterated a fixed number k of times with unary high branches, without incorrectly applying the R79 fixed-tree statement that required at least two selected children. Start with the full actual prime dyad (or a supplied inverse-log-density nonterminal subset). At each join the exceptional underlying h count can be made smaller than every fixed inverse-log fraction of its height scale. Starting with uniform mass at most O(L/V), an actual parent with its high support of one uniquely recovers h, so the atom bound at a stage of height W is multiplied by O(L H/Y_0) while its new height is W times Y_0. The normalized density exponent grows by only a fixed additive constant per stage. There are finitely many dyads at each fixed stage; choose the single-join accuracies successively using these normalized exponents, before the large marker parameters. The total discarded mass is o(1) for fixed k. The same argument as the R79 frontier proof therefore supplies arbitrarily high genuine unary high chains of every separately fixed length

            p_k -> p_(k-1) -> ... -> p_0, 
            D(p_i)=a_i p_(i-1), a_i>1 polylog(p_0).

All i>=1 are strictly decreasing along the forward direction and genuinely nonterminal; one may drop the final p_0 row if it is terminal, or take an additional join so that every selected row is nonterminal. The true selected child log-share is 1-O(H/L); the sum of other child shares is O(H/L), not zero. A diagonal sequence can use growing k with sufficiently large scale after each fixed theorem. It does not give a uniform growing-depth extraction error or permit deep super-inverse-log sources.

For a positive diagonal weight stable under every fixed polylog multiplier (uniformly for y/x between (log x)^-C and (log x)^C for each fixed C, as x->infinity), each fixed such chain has w(p_i)/w(p_j)=1+o(1). This includes log powers and exp((log n)^a) for fixed 0<a<1, but is NOT asserted for every slowly varying weight (e.g. exp(log n/loglog n) has fixed nontrivial ratios at polylog multiplier). On the finite compression to the literal selected chain the only retained edges are the indicated true high-child edges, with orthonormal-coordinate coefficients 1+o(1). First choose its length k and then a large enough scale so their errors are O(k^-2). The nilpotent chain matrix therefore has unit-circle approximate vectors of normalized residual O(1/k), by the same sine calculation as R83, plus the coefficient perturbation of norm O(k^-2).

There is a stronger row-size obstruction to using this finite-chain approximation as a bounded full Hilbert operator for these stable weights. In a nonterminal actual source dyad of inverse-log density, almost every genuine q has ≫Y_0/(L H) true distinct parents at a single join. Nonterminal source dyads of this size exist already, e.g. reduced prime AP p=1 mod6 and p=2 mod5 (then p−2>5 divisible by 5) by ordinary prime distribution. Each parent's q-edge has coefficient 1-o(1) in these stable orthonormal coordinates. Their squared row norm therefore tends to infinity once D0>2. This remains true in the restricted giant-child submatrix retaining q>=p^(1-delta) for any fixed delta>0. The full Hilbert operator at such weights is in fact unbounded, consistent with §2, and there is also no uniformly bounded giant-child Hilbert extension in this regime. In particular we do not claim full-operator essential spectrum from these finite prime compressions. Their actual arbitrarily long approximate chains and high row multiplicity arise from log-near-conservation despite genuine strict integer descent. The raw ordinary Collatz obstruction of §1 instead applies to bounded operators and uses long real upward *and* downward paths. The comparison pinpoints the different needed weight geometry, without conflating branching with deterministic cycles.

## 5. Explicit weight and finite-tail certificate for genuine first-record dynamics

Here a general construction works for both actual systems, including before their desired arrival statements are known.

Choose a base range {1,...,B_0} of checked starts (in the prime case intersect the state space) and a specified actual terminal set C; entering either is declared a successful boundary exit. Every base start must independently be verified to reach the desired genuine C if the intended conclusion is arrival into C, rather than just into the base. Fix 0<eta<1. Starting at x outside the boundary, follow the *actual* path until it either enters the boundary (record success) or reaches a state y<=eta x (a record jump). If the event never happens record a *distinct failure*, not a cycle in C. For prime paths use the actual log-share law, for ordinary Collatz the deterministic actual parity rule. The two stops may be simultaneous; give boundary priority. Let J be the substochastic kernel of completed internal record jumps, b the success functional and f the nonarrival functional. Thus on basis starts their nonnegative column masses satisfy 1=b(x)+f(x)+Σ_y J_yx. No assumption of f=0 is made.

On the same state space embedded in positive integer heights use the explicit fixed weight w(n)=A^n with real A>sqrt(2). For every such actual kept kernel, independent of the unknown nonarrival events,

          ||J||² <= Σ_(h>=1) A^(-2h) = 1/(A²-1) <1.             (8)

Indeed if J_yx>0 then y<=eta x<x; in orthonormal coordinates the row Cauchy argument used for (4) gives ||J||²<=sup_y Σ_{x} J_yx A^(2(y-x)), since its columns have mass <=1. For fixed y there is at most one integer x per positive displacement h=x-y. This proves (8), and the Hilbert space embeds in l1 via Σ A^-2n<infinity. If E_N is projection onto starts <=N, the same proof using x>N gives

      ||J(I-E_N)|| <= A^{-(1-eta)(N+1)} / sqrt(1-A^-2),           (9)

with the inequality valid for noninteger (1-eta)(N+1) as a lower real bound on integer h. Thus J is compact with explicit finite-column error, unlike the raw operators of §1. It is not the raw operator on a disguised index set: all kept transitions are genuine first arrivals, and the discarded mass is tracked separately.

The useful finite test involves both the actual time and the height tail. Stop each first-record attempt at raw time T if still unresolved. Let J_T,b_T be the completed internal and successful exits by that time, and f_T(x)=Pr_x(no event by time T). These are determined by finite actual paths on every specified finite set of starts. They satisfy the same column identity, J_T increasing entrywise to J, b_T increasing to b, and f_T decreasing to f. In the deterministic case f_T is 0 or 1. In the branch case it is the sum of the actual path probabilities, not the number of unvisited leaves. We have the computable certified estimate

       ||f_T||²_{H*} <= Σ_(x<=N,outside boundary) A^-2x f_T(x)^2
                             + A^-2(N+1)/(1-A^-2).              (10)

Likewise ||b_T||_{H*} has finite-column tail at most A^{-(N+1)}/sqrt(1-A^-2). For fixed N the finite sums in (10) need only actual raw paths through time T; in the Collatz case all their visited heights are <=3^T N+(3^T-1)/2, and in the prime case they are <=N+2. Equations (8),(9) hold uniformly for J_T with the same strict gamma=(A²-1)^-1/2.

Repeated kept record jumps actually decrease by eta, so only finitely many can occur before boundary or nonarrival from any fixed start. This gives the exact success and failure after all record attempts as b(I-J)^-1 and f(I-J)^-1. The known successful mass obtained when censoring each attempt at time T is b_T(I-J_T)^-1. The censored unresolved mass is f_T(I-J_T)^-1. The latter bounds any additional true eventual successful mass missed by censoring: a censored successful path is an actual successful path, while all newly successful paths must have passed through some first unresolved record attempt. Summing the nonnegative path weights proves the componentwise bounds, or just condition on the first such attempt. The finite-time record algorithm has total mass one between these two endpoints (the record height decreases, so no infinite succession of kept transitions), and the operator-norm uncertainty interval satisfies

   || f_T(I-J_T)^-1 ||_{H*} <= ||f_T||_{H*}/(1-gamma).           (11)

Thus (9)--(11) are an explicit finite-tail certificate for arrival mass, using a predetermined Hilbert weight independent of actual stopping times. They need no unknown potential h_x from R83. A family of verified (10) bounds tending to zero as N,T increase, with the same weight, is sufficient for actual boundary completeness. Conversely boundary completeness gives f=0 and dominated convergence in (10)'s full infinite sum. In particular the actual f_T norms tend to zero exactly when f is zero everywhere. Merely proving J_T and J compact or estimating their spectra supplies none of this missing-mass conclusion. Taking limits without monitoring f_T would incorrectly erase nonarrival.

The finite-tail obstruction is concrete in both actual systems. For ordinary Collatz, for every fixed T take k=ceil(T/2) and the earlier increasing tower with n_0=2^(k+1)b-1 and arbitrarily large b. Through time T no actual point has height <=eta n_0 or enters the fixed base or known cycle. Thus f_T(n_0)=1 for infinitely many literal integer starts, indeed for this arithmetic progression outside a finite initial range. Among integers up to a large bound the asymptotic lower fraction from this progression is 2^(-k-1). This is not a proof of nonarrival, but it refutes a fixed universal raw deadline; even perfect spectral estimates on the kept records cannot prove that the corresponding unresolved columns eventually succeed.

For prime history choose eta=1/2 and a checked sufficiently large base. Every genuine nonterminal step immediately goes below eta times its parent (all children <=(p+2)/5). Any omitted genuine terminal pair wholly above the base and large enough has both vertices above half either starting value and cannot exit at all; even when q is a member of the omitted cycle it is not thrown into a success bucket. A cycle meeting the checked base cannot be omitted if the base really reaches C. Accordingly the remaining unknown f in this prime record realization is exactly the missing-cycle issue. Explicit Hilbert contraction on the successful/kept part is compatible with infinitely many missing cycles; its norm cannot force another terminal. In ordinary Collatz the same certificate separates actual record completeness from spectral contraction, but the raw time-to-record tail at arbitrary starts remains unproved. There is no equivalence between the two conjectures.

The common result sharpens the distinction made in R83: the acceleration itself can always be given a uniform explicit compact contraction on an integer-height Hilbert space, while its separate missing-mass functional carries the unresolved all-start arithmetic assertion. This is a finite, measurable precision budget (including height and raw-time tails), not an independent proof of its required vanishing. In the twin-prime project it does not replace the still missing signed true prime-source comparison of the R82 physical carrier or supply new terminal colors. The exact inverse-chain pressure of §3 is useful for genuine transient spectral structure, but its bounded-cofactor paths and R79 near-full descending witnesses do not by themselves produce genuine two-cycles.
