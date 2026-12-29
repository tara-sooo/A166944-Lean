# Round 65: sharp relative entropy budget for actual prime-parent transport

The Collatz comparison uses finite inverse-word accessibility and entropy deficit contraction; see the R56/R60 discussion of the supplied additive-routing paper. R60 identified an actual inverse realization loss relative to a residue model. Here a different positive calculation uses the *relative real AP transfer of R64 itself* and gives the sharp entropy budget, even for arbitrarily sparse actual source families. It uses the public OpenAI/math #384 Dirichlet GRH specialization, and R55/R56 moment results only if the optional cofactor conditions are imposed. This result concerns a genuine one-step relation, not a new low-history prime source.

## 1. Real parent relation and its exact order of mass

Fix 0<alpha<beta<1/2. Let S_X be any nonempty subset of actual primes in [X^alpha,X^beta]; it may be selected by their full true genealogies. Put M_X=sum_{q in S_X}1/q, and let mu(q)=1/(q M_X). Let nu be the uniform probability on the actual primes p in (X,2X]. Define q ~ p if q divides D(p)=p-2e(p), with e(p)=+1 or -1 according to p mod6. Optionally require of the *same actual cofactor* a=D(p)/q any of the simultaneous usual one-sided history-charge bounds of R64 (and their two-sided version under finite terminal palette). In all cases N(q) is the set of actual parents of q in this relation.

The two reduced CRT classes p=1 mod6,p=2 modq and p=-1 mod6,p=-2 modq are disjoint. Under GRH their counts are uniformly (1+o(1)) X/(2(q-1) log X) each (fixed beta<1/2). The usual-history condition removes o(1) relative mass uniformly per q: the ordinary actual cofactor dyad has size X/q, and an arbitrary fixed inverse-log exceptional proportion, by R64. Thus, uniformly for all q in S_X, even a singleton,

    r(q):=nu(N(q))=(1+o(1))/(q-1)=(1+o(1))/q.                      (1)

No distribution of the source family among residues is assumed. Uniformity is individual, so the equality persists on summing over any actual subset. Each parent p has at most D0=floor(2/alpha) neighbors in S_X, for large X: the product of its distinct neighboring primes divides D(p)<=2X+2 and each is >=X^alpha. Hence for any nonempty A subset S_X, letting N(A) be its union of actual parent neighborhoods,

    (1-o(1)) M_X mu(A)/D0 <= nu(N(A)) <= (1+o(1)) M_X mu(A).      (2)

This remains valid with all the above optional simultaneous cofactor restrictions. It is a genuine relative count on the true prime set, including arbitrarily small source masses. For the full polynomial-exponent shell, M_X -> log(beta/alpha), so the neighborhood law is linear in the source mass; for an ordinary fixed-ratio dyad [Y,2Y] within the allowed heights, M_X~log 2/log Y. No power-type neighborhood expansion with exponent rho<1 can hold uniformly for the full shell: a singleton q has ratio nu(N(q))/mu(q)^rho=(1+o(1)) M_X^rho q^{rho-1}->0.

## 2. Optimal entropy transport, all source laws

For any probability eta on S_X, let a permitted joint probability pi(q,p) have source marginal eta, target marginal omega, and support only the above relation. Define the fixed baseline coupling

    Gamma(q,p)=mu(q) * nu(p) * 1_{p in N(q)} / r(q).

Its target marginal nu_0 has density relative to nu

    b(p)=sum_{q~p} mu(q)/r(q).

For k(p)=# {q in S_X:q~p}>0, (1) gives uniformly

    b(p)=(1+o(1)) k(p)/M_X,
    Gamma(q|p)=(1+o(1))/k(p) whenever q~p.                       (3)

For k(p)=0, b(p)=0; every permitted omega is supported on k(p)>0. The o(1) is uniform and does not deteriorate for sparse S_X. All relative entropies below are finite because the sets are finite and supports compatible.

Chain rule and nonnegativity of conditional relative entropy give

    D(eta||mu) <= D(pi||Gamma)
                = D(omega||nu_0)+ E_omega D(pi(q|p)||Gamma(q|p)).

By (3), the last expectation is at most E_omega log k(p)+o(1) (the entropy of a conditional probability is nonnegative). Also

    D(omega||nu_0)=D(omega||nu)+log M_X-E_omega log k(p)+o(1).

The log k terms cancel. Consequently **every** permitted coupling satisfies

    D(omega||nu) >= D(eta||mu)-log M_X-o(1).                      (4)

This sharper lower is not just a singleton obstruction; no branching rule or adaptive randomization inside the same relation can beat it. For the actual constructive kernel which sends each q to its uniform parent law nu(.|N(q)), the conditional source-side divergence vanishes and D(pi||Gamma)=D(eta||mu). The target conditional divergence is nonnegative, hence

    D(omega||nu) <= D(eta||mu)-log M_X+log D0+o(1).                (5)

Equations (4),(5) locate the minimum output entropy within a fixed additive constant, uniformly over all source probability distributions and even source families with reciprocal mass tending to zero at a power rate. For a singleton q the minimum is exactly -log r(q)=log q+o(1), achieved by its uniform real-parent law. Here eta=mu and -log M_X=log q, as expected.

In particular on the full exponent shell the optimal entropy coefficient is 1, with bounded additive loss. No fixed coefficient rho<1 plus bounded additive error can work uniformly: for delta_q in the full shell D(delta_q||mu)=log q+log M_X, and (4) forces output entropy at least log q-o(1). For a fixed-ratio source dyad there is instead an additional log log Y+O(1) cost. For a truly sparse source family with M_X small the additional cost is exactly -log M_X up to O(1), not merely a loss from a crude upper bound on progression counts.

The same calculation applies to composition of finitely many such relations whenever their actual intermediate source and target laws are specified compatibly; it does not assume that a one-sided cofactor's typical charge becomes atypically small at a later stage. When roots are rescaled to a larger height the identical absolute entropy can be a smaller fraction of that height, but the same dilution appears in their transported source charge. This is the R64 convex exponent budget in entropy form, not a mechanism for beating it. The Collatz-type power-expansion hypothesis and uniform entropy contraction cannot be imported for this true one-step prime relation. A genuinely new correlated source or atypical-cofactor edge law remains necessary for a stronger rare-root supply.

## 3. General actual composite source labels (independent auditor corollary)

The same proof handles an arbitrary nonempty source family of actual integers d in [X^alpha,X^beta], with (d,6)=1 and with relation d|D(p), including the optional actual cofactor restrictions. Now r(d)=(1+o(1))/phi(d) uniformly by the same relative GRH AP estimate, and use M_X=sum_d 1/phi(d), mu(d)=1/(phi(d) M_X). Equations (3),(4),(5) hold unchanged with D0 replaced by the maximal actual number of source labels at one root. In general that number is <=tau(D(p)), with log tau(D(p))=O(log X/log log X), yielding a sublinear-log additive cost in (5); the lower (4) is unchanged. If every source label is squarefree with all prime factors >=X^epsilon for fixed epsilon>0, each parent has only 2^{O(1/epsilon)} such divisors, so the cost is again bounded. Moreover the full allowed source shell has M_X=O(log X), by the standard divisor expansion d/phi(d)=sum_{k|d} mu(k)^2/phi(k) and convergent sum of 1/(k phi(k)) over squarefree k. Thus grouping arbitrary genuine composite sources does not supply a fixed proportional reduction of a log-height-scale input entropy through this one-step relation. The same sharp budget applies to the full actual source incidence relation, not only individual prime tags.
