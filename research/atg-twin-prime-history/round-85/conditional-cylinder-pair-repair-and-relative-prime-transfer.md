# R85: uniform conditional local repair, a log-free return tail, and genuine relative AP transfer

This pure arithmetic dynamics note strengthens the independently audited R83 paired affine-join theorem and R84 return-chain results. We prove a conditional bound on every specified 2-adic cylinder, demonstrate a genuine quadratic-depth limitation for such uniform bounds, and transport the finite certificates to actual primes in reduced progressions by external Dirichlet GRH. We also distinguish a variable actual inverse-progression cohort from the singular inverse tree of a fixed basin seed. We use R83's arithmetic translation repairs and Foster drift proof, not an assumption of ordinary Collatz convergence. The older R83/R84 bounds are independently audited inputs; the log-free refinement below is a new paper estimate.

Let T(x)=x/2 for x even and (3x+1)/2 for x odd. For the local relaxed repair synchronize x=m and y=T(6m+1)=9m+2, as in R83. The simultaneous relation is y=3^D x+R, D an integer and R in Z[1/3] viewed in Z_2. Absorption at D=R=0 is a finite genuine affine joining certificate for m and 6m+1. All conditional probability statements concern fresh Haar parity bits inside the explicitly specified cylinder. They are not probability assumptions about an arbitrary fixed positive integer.

## 1. A log-free slope-alignment tail

R83 proved the exact mismatch-wait estimate while D!=0: conditional on any fixed past parity prefix, the probability that the next ell parities agree in both trajectories is at most

    2^(-max(0,ell-v_2(3^D-1))).                             (1)

Indeed both length-ell parity words agree exactly when x=y mod 2^ell, and the conditional x is Haar, giving the linear congruence (3^D-1)x+R=0 mod 2^ell. The valuation formula gives v_2(3^D-1)=1 for odd D and 2+v_2(|D|) for even nonzero D. Thus the holding time W, including the step of the next mismatch, satisfies the conditional estimate

    E(W | current prefix/state) << 1+v_2(|D|).             (2)

A mismatch moves D by +1 or -1 with equal probabilities, since it occurs exactly when R is odd and the fresh x parity is fair. The embedded walk until zero is exactly a simple symmetric walk. In R83 a maximum-holding-time argument gave a logarithmic loss. We now remove that loss by summing expected holding costs along the killed walk.

**Lemma.** If the current x is Haar, D=D_0!=0, and tau_0 is the number of synchronous steps before the first slope alignment D=0, then uniformly in the admissible offset R,

    P(tau_0>N) <= min(1, C (|D_0|+1)/sqrt(N)),              (3)

for all N>=1.

**Proof.** By reflection use start s=|D_0|>=1. Let Z_i be the positive mismatch-embedded walk started at s, stopped on its first hit J of zero. We bound the expected time during the first J wedge N mismatch waits. When s>sqrt N the stated bound is trivial; assume s<=sqrt N.

Write p_i(z) for the usual simple symmetric walk transition from zero. The elementary binomial estimate gives p_i(z)<=C i^(-1/2) exp(-c z^2/i) for i>=1, interpreted as zero for inadmissible parity or support. For 1<=i<s^2, the unrestricted walk supplies

    P(s+S_i in M Z) <= C(1/M+1/sqrt i)                     (4)

uniformly for positive integer M, by summing that Gaussian upper along a lattice of spacing M with any shift (bound the nearest terms separately and then compare to the Gaussian integral). On i<J, 1<=Z_i<=s+i. As v_2(Z_i)=sum_{ell>=1} 1_{2^ell | Z_i}, (4) yields

    E[1_{i<J} v_2(Z_i)]
          <= C+C log(2+s+i)/sqrt i.

Including the unit holding cost and the initial state i=0, the sum over i<s^2 is O(s^2+s log(2+s)).

For i>=s^2 use the reflection-principle killed heat kernel

    p_i^+(s,x)=P(Z_i=x,i<J)=p_i(x-s)-p_i(x+s),  x>=1.

In this range a useful uniform bound is

    p_i^+(s,x) <= C s x i^(-3/2) exp(-c' x^2/i).           (5)

For completeness, put u=|x-s|, v=x+s=u+2 min(x,s). When p_i(u)>0 and v<=i, compare adjacent binomials via p_i(k+2)/p_i(k)=(i-k)/(i+k+2). Telescoping the product shows 1-p_i(v)/p_i(u)<=C s x/i, since the sum of the individual losses is <=C min(x,s)(x+s+1)/i. If v>i, the same bound follows since s x/i>=1/2; if parity/support is inadmissible the difference vanishes. Multiply by the Gaussian bound on p_i(u), and use s<=sqrt i to replace exp(-c(x-s)^2/i) by C exp(-c' x^2/i). This proves (5).

For M>=1 the elementary upper sum over positive multiples satisfies

    sum_{x in M N, x>0} x exp(-c' x^2/i) <= C i/M.

When M<=sqrt i, compare the sum over x=M j to the Gaussian integral; when M>sqrt i its exponential tail is smaller than the same bound. Sum (5) over M=2^ell to get

    E[1_{i<J} v_2(Z_i)] <= C s i^(-1/2),
    P(i<J)              <= C s i^(-1/2)                   (6)

for i>=s^2. Thus the total expectation of the unit and valuation costs over all i<J wedge N is O(s sqrt N): the early sum O(s^2+s log(2+s)) is also bounded by this as s<=sqrt N. By (2), summing actual conditional wait expectations (no independence is needed for the holding times), the expected synchronous time consumed by the first J wedge N waits is at most C(s+1)sqrt N. If tau_0>N then either J>N, whose probability is O(s/sqrt N) by (6), or those waits have total time >N. Markov proves (3).

In particular the odd-offset first-return excursions of R83 have upper duration tail O(N^-1/2), uniformly in the entering odd integer offset. Their lower tail c N^-1/2 from the mismatch walk is unchanged. Fact (3) does not assume synchronization of actual fixed inputs, nor that reaching equal slopes already joins them.

The R83 return-state proof otherwise applies without change: the expected positive log drift of the affine coefficient is controlled by its mean-one martingale; the ordinary p-moment bounds on affine intercepts for fixed 0<p<1 survive stopping by the same finite union and return-tail argument; the integer-offset Foster drift and finite exact local repairs therefore give embedded return count expectation O(1+log(1+|c|)) when D=0, offset c, with x Haar. With (3), the conditional truncated expected duration of each embedded return is now O(sqrt N), rather than O(sqrt(N log N)). This is the only time-tail improvement needed below. In particular for any fixed integer translation c the genuine synchronous joining certificates satisfy

    P(no affine join of x and x+c by N)
                    << (1+log(1+|c|))/sqrt N.             (7)

This follows exactly as in R83 Section 5d, summing the truncated durations up to absorption by their conditional expectations and using the finite expected embedded count.

## 2. Uniform conditional repair inside any specified arithmetic cylinder

Fix any depth d>=0 and any residue class m=r mod 2^d. Both synchronized parity words of x=m and y=9m+2 of length d are fixed on it. After these d steps the actual x variable is Haar under the conditional Haar law (its affine restriction on that cylinder has odd multiplier after rescaling). The relation state satisfies

    |D|<=d+2,             log(1+|R|)<=C(d+1).              (8)

For the second bound write x_d=A x+B and y_d=A'(9x+2)+B' along the fixed words, where 0<A,A'<= (3/2)^d and 0<=B,B'<= (3/2)^d-1 by the affine recursion. Then 3^D=9A'/A, and R=2A'+B'-3^D B, giving (8). These are fixed rational coefficients on that entire residue class. The y variable is Haar too, since its slope relative to x_d is the odd 2-adic unit 3^D; their future marginal parity sequences are therefore individually iid fair bits.

Starting at this possibly displaced relation, the first slope-alignment time tau_0 has uniform conditional tail O((d+1)/sqrt N) by (3). At alignment, write the fresh affine iterates

    x_tau=A_tau x+B_tau,
    y_tau=A'_tau(3^D x+R)+B'_tau.

Their slopes coincide, so the resulting offset is exactly

    c_0 = A'_tau R+B'_tau-B_tau.                            (9)

It is an ordinary integer: the finite residue prefix has positive ordinary integer realizations of the original pair, and the equal-slope difference at those realizations is integral. This also covers a prefix already aligned, where tau_0=0.

The expected log magnitude at this stopping time is bounded uniformly by

    E log(1+|c_0|) << 1+log(1+|R|)+log(2+|D|)
                                  << d+1.                 (10)

Here are the stopping estimates. For either marginal parity sequence, the affine coefficient is a positive mean-one martingale, so E log^+ sup_n A'_n<=1. For every fixed p in (0,1) the affine intercepts have uniformly bounded p-moment, as proved in R83 using E(3^eps/2)^p<1. For J_tau=1+B_tau+B'_tau and T large, split at n=floor(T^(p/2)). The alignment tail (3) gives probability at most C(|D|+1)T^(-p/4) beyond n. The union of the marginal moment bounds for n+1 possible stopping instants gives O(T^(-p/2)). Thus P(J_tau>T)<=min(1,C(|D|+1)T^(-p/4)+C T^(-p/2)), and integrating this log-tail yields E log J_tau<<1+log(2+|D|). Apply (9) to finish (10). There is no assumption that the stopped intercept distribution is its fixed-time marginal.

At the first alignment the fresh state is conditionally Haar on its finite prefix. R83's translation repair and return-chain expectation can now be used with the random integer c_0, and (10) bounds their expected number of embedded transitions by O(d+1). Each existing transition has conditional truncated duration O(sqrt N) by Section 1. Tonelli and Markov, exactly as in R83 Section 5d, bound the tail of their total duration by O((d+1)/sqrt N); split off the first alignment duration with (3). This proves the main assertion:

    Haar(no affine repair by synchronous step d+N
              | m=r mod 2^d)
             <= min(1, C(d+1)/sqrt N),                    (11)

uniformly over every residue r, initial depth d and N>=1. The initial right ordinary accelerated trajectory has one extra step, as in R83. In particular the statement applies after an arbitrary mixture of depth-d residue prefixes, **provided** that within each prefix the remaining variable is Haar. It is not a conditional theorem on an arbitrary further point selection inside a cylinder. At d=0 it improves the original density bound of R83 to O(1/sqrt(log X)) on taking N comparable to log X and rounding the finite residue union once.

### A real quadratic conditional-depth limitation

The factor d in (11) reflects a genuine unfavorable starting slope and cannot in general be replaced by an absolute constant. For d=3k take m congruent to -1 mod 2^d. The first d simultaneous parity steps match the negative trajectories x=-1 (always odd) and y=-7 (the cycle -7,-10,-5, with two odd steps per three). Thus the actual relation on this positive integer cylinder has D=2-k after d steps. It has no earlier affine absorption: any such identity would also hold on the two disjoint negative cycles at m=-1.

For k>=3, any affine repair in N more synchronous steps must first bring D=2-k to zero. It has at most N fair mismatch changes. By the elementary maximal simple-random-walk Chernoff/reflection bound,

    Haar(affine repair by d+N | m=-1 mod 2^(3k))
                  <= 2 exp(-(k-2)^2/(2N)).                 (12)

Indeed reaching zero requires a centered unit-step walk to travel upward at least k-2. This bound concerns finite affine certificates, not potentially isolated non-affine coincidences of two individual ordinary positive trajectories. In particular for d growing much faster than sqrt N the conditional certificate probability on these genuine cylinders tends to zero. The scale d=o(sqrt N) in the positive uniform result is therefore a real quadratic-depth boundary, up to the behavior precisely at the boundary; it is not merely a proof's excessive dependence on a prefix index. The R83 bounded-menu obstruction and the specific negative comparison orbit are retained, not interpreted as a positive-integer counterexample.

## 3. Transport to actual prime inputs in reduced progressions

Let d>=1, q odd, and fix one reduced residue class b modulo q 2^d. Thus the depth-d prefix r is odd. On actual primes m in (X,2X] in this class, let B_{d,N} be failure of the affine certificate in (11). This is a union of residue classes modulo 2^(d+N), within the prescribed depth-d prefix. The fraction of its 2^N continuations is bounded by (11). Each continuation together with the modulus q gives exactly one reduced class modulo q 2^(d+N), by CRT.

Under the stated external Dirichlet GRH, the uniform prime AP count in the dyad with any reduced modulus Q in the following sub-half range equals its usual Li-difference/phi(Q) main plus O(sqrt X log^2(XQ)). Summing over the at most 2^N continuations and dividing by the actual base prime count yields

    P_{prime AP}(B_{d,N})
       <= min(1,C(d+1)/sqrt N)
              + O(2^N phi(q 2^d) L^3/sqrt X),              (13)

provided q 2^(d+N)<=X^(1/2-epsilon) for a fixed epsilon>0 and X is large. Indeed the main for each reduced sub-class is exactly 2^(-N) of the ordinary base main, and the base count relative error is smaller than the displayed combined error. In the permitted range the last term is O(X^(-epsilon)L^3), uniform over the base residue and modulus. For d=0 use the automatic odd prime residue as the first specified bit, with harmless depth/exponent changes. The method likewise permits any fixed auxiliary reduced odd progression, for example a specified class modulo 3 or a product of already identified prime labels.

For comparison, the same argument on ordinary positive integers in any such residue class gives error O(q 2^(d+N)/X) from at most one rounding term per refined sub-class and division by the true base size; no prime-distribution theorem is needed there.

For instance take q<=X^theta with fixed theta<1/2, d=o(sqrt L), L=log X, and N comparable to L chosen with a fixed half-level margin. Then on **every** specified reduced prime progression of depth d the actual relative prime fraction of inputs carrying the finite paired repair tends to one, uniformly. This is not just an ordinary integer density statement: it transfers the precise finite certificate to the specified genuine prime population. The obstructing cylinders in (12), when within the same AP margin, also transfer their low success fraction by the same reduced residue count, up to the absolute additive GRH error. Thus both regimes of the conditional result concern real prime inputs.

If a further actual source weight on the base prime population has normalized likelihood ratio at most R_max, multiply the bound (13) by R_max. For a genuine selected source cohort of ordinary relative AP mass beta, use R_max=1/beta. These are relative transfers on the same actual roots with no independent marking assumptions. With d fixed or slowly growing and N comparable to L, the main error is O((d+1)/sqrt L); thus, for example, inverse-log rare subsets of relative mass L^(-b) with b<1/2 are within range if the depth budget is also respected. An actual twin-terminal cohort of natural relative prime size O(1/L) need not be within this range: division by its size can destroy the bound. The theorem alone does not certify repairs on such a rare prescribed subset, nor any new true twin endpoint. This is the precise prime-history comparison between the available ordinary prime conditional transport and rare terminal precision.

## 4. Inverse progression transport from a supplied basin cohort

There is a genuine positive inverse-cohort application, with all inverse legality kept.

Fix a deterministic parity word w of length d. Its unique residue cylinder is m=r_w mod 2^d, with 0<=r_w<2^d, and its actual output is

    T^d(r_w+2^d j)=s_w+3^a j,                               (14)

where a is its odd count and s_w the nonnegative integer value at the representative r_w. For example the usual affine word constant shows s_w<2*3^a. Thus the inverse is a genuine affine bijection at positive large values between its input cylinder and endpoint progression u=s_w mod 3^a. This uses the actual parity word, not an arbitrary rational inverse. If a>=1 and s_w is not a unit modulo 3, large prime endpoints in that progression do not exist; restrict to a nonempty compatible reduced prime progression.

Let u range over actual prime endpoints in (Y,2Y] in a specified reduced odd modulus Q with 3^a | Q and residue consistent with s_w. Take N>=1, and suppose Q 2^N<=Y^(1/2-epsilon). The endpoint progression counting guarantees positive integer inverse m for large Y, since s_w=O(3^a)=O(Q)=o(Y). For every residue j mod 2^N in (14) there is one residue u mod 2^N, since 3^a is odd. Thus the first d prefix of the inverse m is fixed and its additional N bits are exactly the endpoint residue choices. Actual large prime endpoints are odd, so their 2-adic continuation is uniform on one of the two initial parities: this costs at most a factor two against the full continuation fraction of (11) (or condition on the next fixed bit instead). Apply the same GRH AP comparison as in Section 3 to the endpoint variable. Writing L_Y=log Y, the resulting actual inverse-prime-endpoint law satisfies

    P_{u prime AP}(inverse m lacks repair by d+N)
        << (d+1)/sqrt N
                  + 2^N phi(Q) L_Y^3/sqrt Y.              (15)

No claim that the inverse m is itself prime is made: imposing that additional simultaneous affine prime form would require a different input.

If a genuine supplied subset S of these endpoint primes is already known to be in the ordinary basin of 1, and its relative endpoint-AP mass is beta>0, every corresponding inverse m lies in that same basin by (14). On a relative proportion at least

    1 - O( beta^(-1)[(d+1)/sqrt N
                         + 2^N phi(Q)L_Y^3/sqrt Y])

of these same selected inverse roots, the local repair also puts 6m+1 in the genuine basin. Equivalently for any such known-basin cohort with beta dominating the displayed error, almost all these actual inverted inputs and their relaxed-even partner are in the ordinary basin. This is a positive conditional repair on a supplied variable inverse cohort; no replacement of its endpoint by an unrelated random seed has occurred. It can also be stated for a weighted endpoint law with the corresponding likelihood-ratio condition.

The needed genuine basin cohort lower is a separate input. A single fixed previously verified endpoint, or a finite list, does not have the relative mass in a growing prime AP needed for (15). No claim of a thick unconditional prime basin cohort follows from R83 density-one local equivalence, which does not identify its common component.

## 5. Why the fixed-seed inverse law is singular, and the missing relative input

There is a direct uniform entropy obstruction to replacing the preceding variable endpoint distribution by the depth-d inverse tree of one fixed known integer seed u. This holds even though every such inverse input is already individually in the basin if u is.

For positive integer y the map T has the actual even preimage 2y, and has the odd preimage (2y-1)/3 exactly if y=2 mod 3. In that branching case the even preimage 2y is 1 mod 3 and itself has just the single even preimage at the next inverse step. Let M_d be the maximum, over positive seeds u, of the number of distinct actual preimages under T^d. Then

    M_0=1,  M_1<=2,   M_d<=M_(d-1)+M_(d-2) for d>=2,

by splitting the branching case into its odd arm and its even-then-forced-even arm; the nonbranching case has at most M_(d-1) preimages. Consequently M_d<=F_(d+2)<<phi^d, where phi=(1+sqrt(5))/2<2.

Every depth-d inverse input to this **one seed** has a distinct length-d parity word: specifying that word and its exact endpoint u fixes its unique affine inverse value. The 2-adic prefix cylinder corresponding to each word is also distinct. Therefore any probability distribution on this fixed-seed inverse set, even one reweighted arbitrarily, has residue-prefix entropy at most log M_d=d log phi+O(1). Relative to the uniform distribution on all depth-d parity cylinders, its relative entropy is at least

    d log(2/phi)-O(1),                                     (16)

and the reference mass of all feasible inverse-prefix cylinders is at most O((phi/2)^d). This is an actual combinatorial upper on the available inverse law, not a model counterexample. Restricting to a finite list of fixed seeds loses at most the logarithm of the list size in this entropy estimate.

More importantly, even conditional on one feasible prefix, the remaining T^d(m) is **exactly the fixed seed**, rather than Haar. Estimate (11) is uniform over arbitrary prescribed prefixes only with fresh Haar continuation; it cannot be reused as if a fixed seed had this conditional continuation law. The law in (15) works because its actual endpoint is allowed to vary through a reduced prime progression and the refined congruence law is proved there. Bound (16) alone does not assert that the genuine fixed-seed inverse inputs are bad for local repair (it may well be that many repair); it forbids concluding a relative result about them merely from their unconditioned Haar density. One would need a new inverse-tree law that controls the relevant **early** parity prefixes or their remaining endpoint shifts with adequate relative precision on that actual seed-specific population. This result does not supply it.

In summary, the conditional local theorem is quantitative and uniform inside every genuine prefix cylinder, with real prime AP and inverse endpoint extensions and a matching quadratic-depth obstruction. Ordinary density-one repair and an arbitrary prefix selected by a route do not certify the remaining specific positive inputs unless the post-prefix distribution is actually controlled. The fixed-seed inverse law retains a separate singular entropy cost. These distinctions parallel the rare-source versus ordinary-source issue in actual prime genealogies, but neither a general pointwise Collatz theorem nor an implication yielding infinitely many twin primes is established.

## 6. GRH character-L1 improvement beyond the individual progression half level

The preceding sum of individual reduced-class errors can be improved on this exact union of bad continuation residues, using the independently developed GRH character method of the sieve team. Retain d>=1, q odd, the fixed reduced base class b modulo M0=q 2^d, and write M=q 2^(d+N). Let A be the set of its permitted refined reduced classes lacking a finite affine repair by d+N, of cardinality B_A<=beta 2^N, where beta is the conditional Haar bound in (11) (or the exact failure fraction if available).

Expand the indicator f=1_A on the group of units modulo M with the normalized character Fourier coefficients

    f(x)=sum_chi fhat(chi) chi(x),
    fhat(chi)=(1/phi(M)) sum_{x unit} f(x) conjugate(chi(x)).

By Parseval and Cauchy, sum_chi |fhat(chi)|<=sqrt(B_A). The principal character contributes exactly (B_A/phi(M)) times the prime dyad count, apart from primes dividing M. The latter cause no difficulty in the range below, where M<X (or may be paid separately). Every nonprincipal character modulo M, including an imprimitive character extended from its inducing primitive one, has the usual GRH twisted-prime sum bound O(sqrt X L^C) uniformly here. The inverse-log conversion from the von Mangoldt GRH bound and removed prime powers only decrease this precision. Thus the discrepancy of the whole bad residue union is O(sqrt(B_A X) L^C), without summing individual AP errors linearly in B_A.

The ordinary base prime count in the reduced class modulo M0 has relative main as before. In particular the strict margin

    q^2 2^(2d+N) <= X^(1-epsilon)                          (17)

with fixed epsilon>0 guarantees M0<X^(1/2-epsilon/2), so its relative prime main holds. Divide the character estimate by that actual base count (and pay its smaller normalization error; if B_A=0 the claim is trivial). Then

    P_{prime AP}(B_{d,N})
       = B_A/2^N + O(phi(q 2^d) L^C sqrt(B_A/X))
       <= beta + O(phi(q 2^d) L^C sqrt(beta 2^N/X)).        (18)

This is a bound on the actual conditional prime probability of the exact bad union, not an individual AP asymptotic at modulus M beyond half, nor a claim of relative error on a zero or arbitrarily tiny bad mass. Condition (17) makes the second term O(sqrt(beta) X^(-epsilon/2) L^C). For q=X^o(1), d=o(sqrt L) it permits continuation length N approaching (1-epsilon') log_2 X for any fixed epsilon'>0 with the appropriate margin, instead of the previous half-level length. Thus the log-free slope repair theorem transfers through a substantially longer **actual finite prefix** on reduced prime progressions.

The same character bound holds for the endpoint prime AP union in the inverse-word setting of (15): use Q in place of q 2^d, and account for the fixed odd endpoint parity (or first condition on it), so a sufficient margin is Q^2 2^N<=Y^(1-epsilon). Any subsequent known-basin or other source cohort restriction still requires division by its actual relative mass as above. Neither the fixed-seed entropy obstruction nor the lack of precision for a natural terminal prime fraction O(1/L) is removed.
