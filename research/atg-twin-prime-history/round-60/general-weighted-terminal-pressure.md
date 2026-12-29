# R60: a general weighted terminal-pressure threshold and a positive-reward restriction

This extends the signed trace argument of R58--59 beyond a single zero-count or single exponential local reward. It is a result on the actual signed prime genealogy. The assumption on terminal pressure is not proved; in particular no new true twin endpoint is supplied.

## 1. A fixed completely multiplicative pressure

Let f be any fixed completely multiplicative function on the positive units modulo 6 with 0<=f<=1, f(1)=1. Assume

    f(p) <= f(D(p))                                           (1)

for every actual nonterminal prime p>3, and assume f(t)<1 for at least one prime t>3. The boundary values on actual terminal primes need not coincide. Let E be the set of all actual terminal primes. Suppose that, for some s_0<1,

    sum_(p in E) f(p) p^(-s_0) < infinity.                    (2)

Then, using the same public OpenAI/math #029 primitive-root theorem as an external input as in R58, there exists s<1 such that

    sum_(p>3) f(p) p^(-s) < infinity,
    sum_(n<=X, gcd(n,6)=1) f(n) <<_f X^s.                     (3)

The constant and s may depend on the whole fixed f. This is not uniform in a moving family.

Here are the precise changes to the R59 proof.

**Harmonic finiteness before any Ford bootstrap.** For nonterminal q with t|D(q), (1) gives f(q)<=f(t). These q include all primes in two reduced classes modulo 6t except the terminal primes. Their harmonic density is 1/(t-1), since the terminal upper sieve makes the reciprocal sum of terminal primes finite. The random-forbidden-prime argument in R59 applies with this subset: on nonterminal p use (1) and
f(D(p)) <= prod_(q|D(p),q<=z) f(q), with repeated factors omitted in this upper bound. The two-form Selberg upper sieve averaged over independent forbidden factors bounds the nonterminal weighted count by O(X/(log X)^(1+delta)) for a fixed delta>0. Terminal primes, even with weights one, have convergent reciprocal sum. Hence sum_p f(p)/p<infinity. A second application with every prime q at exclusion probability 1-f(q), as in R59, gives sum_(p<=X) f(p) << X/log^2 X. This also handles weights zero: the inequality and the randomized sieve hold literally.

**Primitive-root witnesses when a low prime has weight one.** Put B={p>3:f(p)=1}. Its reciprocal sum is finite, and B(Y)<<Y/log^2 Y. By (1) a nonterminal p in B has every child in B. The three-form largest-child upper sieve of R56/57 gives

    #{p in B intersect (Y,2Y], p nonterminal} <<_f Y/log^3 Y.

For clarity, its proof uses just B's stated reciprocal and counting bounds. The B-smooth monoid has finite reciprocal sum and harmonic tail O(1/log Z): the prime reciprocal tail is O(1/log Z), and after expanding by the number of prime factors, a product above Z has a factor with log q>log Z/j. The remaining factors have a finite exponential moment in their number, exactly the R57 equation (1) argument. Hence every log-moment of order below one is finite and the singular factors of the fixed three-form sieve are integrable. Remove the small-largest-child sector by the same Rankin bound. For the others p=a q+/-2 with actual largest q and a>=5. If q is nonterminal, D(q) is B-smooth, yielding the third forbidden linear form in the upper sieve; if q is terminal its actual partner is prime, yielding a third actual prime form instead. The resulting cofactor average is the same as in R56 (the terminal partner form is used only as an upper bound, with no requirement that the partner also be in B). Thus the argument is unchanged for B and uses no specific identity of a zero-history charge.

By (2), the terminal part of B is power-sparse. Therefore B itself has the O(Y/log^3 Y) dyad upper bound. For each fixed p with f(p)=1 the signed integer e(p)p=+/-p is admissible for the published primitive-root theorem #029. That theorem supplies at least c_p Y/log^2 Y primitive-root primes in large dyads, so one can choose a fixed witness ell not in B. In particular f(ell)<1. This verifies exactly the witness required by the two-step kill in R59, without assuming a hard forbidden label or a particular amount of positive local reward on every omitted prime.

**Weighted trace and height bootstrap.** Use all signed unit states modulo the squarefree modulus Q_y on primes in [5,y]. The entry of the reverse arithmetic matrix is the sum f(a)/|a| over normalized cofactors a!=1, with b=2-a x mod Q_y. As in R59 put

    T_y=prod_(p>y) (1-f(p)/p)^(-1).
    d=gcd(2-b,Q_y),
    r(d)=prod_(p|d) [(p-1) f(p)/(p-f(p))].

The normalized reverse step has surviving mass r(d)<=1 before deleting a=1. A column with r(d)=0 is a killed state. Otherwise its residual multiplier draw k has normalized weights f(k)/|k| over primes dividing d or exceeding y. Free coordinates at p|d are uniform among the p-1 units. If a fixed low p divides d and f(p)<1, the factor in r(d) gives a strict kill. If f(p)=1, use the witness ell just proved: if ell|d it kills; otherwise a fixed k=(signed p)^j sends the next coordinate to 2 modulo ell, where the next step is killed with a fixed positive probability. These draws have uniformly positive probability whenever the current survival mass is bounded below, because the full weighted harmonic Euler product is finite and f(p)=1. This is the same two-step argument as R59.

In a closed walk with prescribed d_i,k_i, every prime that enters any d_i has its free unit fixed by its next cyclic activation. The weight after paying that coordinate is f(p)/(p-f(p)); all inactive initial coordinates contribute at most phi(Q_y). The total high-only subset mass tends to zero with the low cutoff, since sum f(p)/p is finite. The d=1 case loses k=1, and the normalized tail T_y tends to one. Thus the few-good and many-good closed-walk bounds in R59 apply without change and give a strict spectral radius gap after first fixing the low cutoff and then taking y sufficiently large. No maximum-column fixed-depth gap is assumed.

Finally define V_h(s)=sum_(height(p)<=h) f(p)p^(-s), including height zero terminal primes. At every fixed height its convergence and continuity for s>s_0 follow by the weighted Euler-product recursion using (1), just as in R59. Repeated/multiple high children cost the square of the high weighted prime mass, and a unique high child is transferred with its assigned cofactor f(a)|a|^(-s), with the same uniformly controlled signed change from D(p) to p. Therefore the R58--59 bootstrap applies: fix the contracting matrix and a finite sufficiently large iterate, choose the height j so the high harmonic mass is small, and then choose s<1 close enough to one. The quadratic induction bounds V_h(s) uniformly in h. Taking h to infinity and using the Euler product proves (3). The proof with some f(p)=0 is unchanged since all such factor contributions are zero; no division by these weights is used.

Conversely, any s-summability in (3) implies the corresponding terminal sum in (2) by restriction. Thus for this class of fixed functions the *existence of a power-saving weighted count*, for actual prime roots or for all units, is equivalent to power-sparseness of the weighted terminal boundary. This is a threshold statement (exponent one versus less than one), not an equality of numerical abscissas below one. For the unweighted endpoint count one must separately know that f is one on terminals, as for the internal-visit Laplace weights; arbitrary f can discount actual terminal pairs.

The entire generalization uses the primitive-root theorem publicly stated in the linked R58 #029 source, plus classical upper sieves and the fully audited signed trace reasoning. It does not rely on rebuilding the external formal theorem.

## 2. Why a clipped zero-slope fluctuation is not an immediate pressure lower

Condition (1) is substantial. When f>0 set h(p)=-log f(p) and extend additively. Then h>=0 and

    h(p) >= h(D(p))                                          (4)

on nonterminals. For every fixed nonterminal t with h(t)>0, the actual stopped tree gives the exact domination

    h(p) >= h(t) F_t(p).                                     (5)

Indeed apply (4) through every branch, stopping on reaching t and leaving its later descendants unexpanded; since all nonterminal children are smaller, no descendant of t can again equal t, so these stopped occurrences count exactly F_t(p). All remaining contributions are nonnegative. If t is terminal, the same argument uses its actual terminal-leaf multiplicity, not an internal count. It does not require any stochastic independence.

For a nonterminal label with positive linear normal order, (5) enforces a positive linear lower normal-order bound on h, so a nontrivial pressure with the required recursion cannot be obtained merely by scaling a centered bounded-local-reward statistic to its typical square-root fluctuations. Such a construction would need a proof of the pointwise inequality (4), including rare large roots; variance/CLT alone is not a substitute. In particular, for a real signed centered additive G the clipping h(p)=max(G(p),0) need not satisfy (4): cancellation between child charges gives the opposite inequality in general. This observation is not a proof that all other designs fail; it is an exact restriction on those using the weighted Ford comparison.

For example, when h(t)>0 at the genuine label 23, the positive slope from R55/R56 yields the obstruction directly. Under the paper normal-order input, (5) implies h(p)>=c' log p on a density tending to one of the actual primes, for some c'>0. A hypothetical pressure lower X^(1-o(1)) must then come from a genuinely rare lower-tail population or from its terminal boundary. The new threshold theorem cannot manufacture such a positive population from the normal-order statement.


## 3. Unconditional-on-terminal-size high-terminal compensation

There is an important application of the general theorem in which no power-sparse hypothesis on the unweighted terminal palette is needed. Fix a cutoff Y and include or exclude each actual terminal pair together, for example excluding its two endpoints from the low palette when the larger endpoint exceeds Y. Use the actual terminal logarithmic reward B_Y(p) of R56, the sum of log t over all high terminal leaf occurrences in the full stopped tree of p. Fix lambda,beta>0 and a true nonterminal seed t, such as 23. Define on prime roots

    f(p)=exp(-lambda F_t(p)-beta B_Y(p)),

and extend completely multiplicatively to ordinary units. The signed nonterminal recurrence for both rewards proves (1). Its high terminal values are exactly p^(-beta), whereas the low terminal boundary is finite. Hence (2) holds for any fixed s_0 in (max(0,1-beta),1), regardless of the size or density of the actual terminal set. The general theorem gives, at some s<1,

    sum_(p>3) exp(-lambda F_t(p)-beta B_Y(p)) p^(-s) < infinity.

In particular the number of actual prime roots in a dyad (X,2X] simultaneously satisfying

    F_t(p) <= a log X,    B_Y(p) <= b log X

is O(X^(s+lambda*a+beta*b)) for fixed nonnegative a,b, by a direct positive weight lower on that cohort. Choose positive a,b with lambda*a+beta*b<1-s. This is an unconditional-on-E-size power-small bound on the joint low-charge, low-high-terminal-mass event (using the stated external primitive-root input).

Consequently, any genuinely supplied cohort of X^(1-o(1)) prime roots with F_t(p)=o(log X) uniformly on that cohort would, for every fixed Y, have B_Y(p)> b_Y log X on all but a power-small exceptional subpopulation, with some fixed b_Y>0. This certifies a positive fraction of actual terminal logarithmic mass above that fixed cutoff on the same roots, and would force new terminals. The value b_Y is not uniform as Y grows; the power bound does not claim that almost the whole logarithmic mass must be above Y. The required cohort's positive lower remains precisely the unresolved point. This extends the R56 compensated rare-count localization from inverse-log probability estimates to a power threshold without imposing finite or power-sparse terminal support, by paying the high terminal mass explicitly.
