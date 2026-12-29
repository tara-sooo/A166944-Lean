# Cold positive-time clock: quenched nonconcentration and the actual local Palm law

R95 and R97 give the annealed positive-time tilted law of the actual prime history when the real fugacity z decreases to zero and z loglog X has a finite limit. This does **not** imply a matching quenched law for a typical individual genuine prime root. We prove a concrete quantitative obstruction from exact low-prime valuations on the same input. It persists even when roots are sampled under the actual annealed tilted root marginal, not just uniformly among primes. We also identify the actual residue-valuation law when time one and its literal endpoint are selected.

This proof uses only ordinary prime counts in fixed reduced classes, elementary BT for a finite valuation tail, and the R97 finite-weighted-terminal positive-time law. As throughout, the true immediate-terminal event is kept separate. No independent new terminal supply is assumed.

## 1. Setup and actual finite-prime valuations

Let E be the full genuine terminal endpoint set. Assume in this note that its weighted mass is finite:

    c_E = sum_{t in E} c(t) < infinity,
    c(t)=t log t/(t-1)^2.

This assumption holds for a finite actual palette, but may also hold for a very sparse infinite E. Fix a finite nonempty subset T of actual literal endpoints, and let c_T=sum_{t in T}c(t). We use T proper so that c_T<c_E when needed for the tilted-root lower below; a fixed known choice such as T={5} is permitted. For prime p~X, p>3, let e(p) be the actual sign mod6 and D(p)=p-2e(p). Put v=log X, H=log v and consider real z=z(X)->0+ with

    z H -> lambda,    0<=lambda<infty.

For a finite fixed set U of actual primes >3, define their genuine valuation vector at p as (v_t(D(p)))_{t in U}. Under the uniform actual prime-root law this vector converges to independent random variables V_t with

    Pr(V_t>=k)=1/phi(t^k)  (k>=1),
    Pr(V_t=0)=(t-2)/(t-1),
    Pr(V_t=k)=1/t^k       (k>=1),
    E V_t=t/(t-1)^2.                                      (1)

Proof: for each fixed sign of p modulo 6, simultaneous conditions t^k|D(p) on distinct t specify one reduced residue class per t^k. CRT and the prime number theorem in fixed reduced classes give the product probabilities; the conditional law is the same for both signs, so mixing signs preserves these products. Exact valuations follow by finite differences. From these cylinder laws on every finite collection of powers obtain convergence of the finite-dimensional discrete valuation vector: the tails can be made small by the single-coordinate probability bound at a fixed large threshold, yielding convergence on the full countable vector space. To obtain convergence of the first moments as well, use BT for t^k<=X^theta, theta<1/2 fixed, and X/t^k+1 integer counts for the remaining powers. After normalization by X/log X, the latter are power-small, and the former tail contribution to E[V 1_{V>K}] is bounded by C(K/t^K+sum_{k>K}1/t^k). This proves uniform integrability of each valuation. The same argument with polynomial-in-k weights gives uniform integrability for each of its fixed moments, though only the first is needed below.

In particular define the exact root event

    B_T={p: v_t(D(p))=0 for every t in T}.
    Then Pr_unif(B_T) -> pi_T := product_{t in T}(t-2)/(t-1)>0.   (2)

This is an actual prime-root residue event. It is not a model-specific independence across the descendant tree.

## 2. Annealed time-one mass and quenched law

For an individual genuine nonterminal p put

    b_z(p)=E_p[z^tau 1_{tau>=1}],
    Q^+_(p,z)= law of (tau,T_hit) under z^tau given tau>=1
                          on this root's actual history.

Set b_z(p)=0 at a true terminal; its positive-time quenched law is not needed. Every nonterminal has b_z(p)>0 because all its actual finite paths reach a terminal and take positive time. The actual annealed positive tilted law weights these root laws using root marginal

    eta_(X,z)(p)= b_z(p) / sum_{q actual prime~X} b_z(q).

By R97, in the present finite weighted-mass regime the annealed law converges in TV to

    nu_lambda = (1+Poisson(lambda)) x (c(t)/c_E)_{t in E},

with the actual root normalization

    E_unif b_z(p) ~ z exp(lambda) c_E / v.                  (3)

These conclusions hold also for lambda=0 (then the positive clock tends to one), by the unrestricted empirical mixture and ordinary dominated convergence when the endpoint weights are summable.

Consider the specific actual event in this endpoint-time space

    A_T={tau=1, T_hit in T}.

Its annealed limiting probability is

    a_T = e^-lambda c_T/c_E >0.                             (4)

For every sufficiently large individual nonterminal p in B_T, on the other hand, Q^+_(p,z)(A_T)=0 exactly. Indeed an actual time-one path to a specified terminal endpoint t is possible if and only if t occurs as a first prime factor child in D(p); no later path is counted at time one. The definition of B_T rules this out. This is a coordinate at which all such roots necessarily disagree with the annealed probability.

The actual uniform root set of terminals has relative size O(1/v) by the classical twin upper. Hence for any 0<epsilon<a_T, for all large X,

    Pr_unif(||Q^+_(p,z)-nu_lambda||_1 >= a_T)
                                >= pi_T-o(1),             (5)

where terminal roots may be assigned any harmless placeholder (they are omitted from this lower). The same conclusion with threshold a_T-epsilon holds if nu_lambda is replaced by the finite-X actual annealed law, since that law converges in TV. This disproves quenched convergence in probability of the cold positive-time law to its annealed limiting law under uniform genuine prime roots. It is not in conflict with the previously proved quenched laws at much longer ordinary clock scales.

## 3. Nonconcentration even under the actual cold tilted root marginal

The weights b_z(p) in the annealed law could a priori suppress the exceptional-root set B_T. They do not do so. We prove the quantitative bound, for proper T,

    liminf_{X->infty} eta_(X,z)(B_T)
             >= e^-lambda pi_T (c_E-c_T)/c_E >0.          (6)

Take any finite set U of actual terminal endpoints disjoint from T. For large prime p, the actual time-one probability to U is exactly

    a_U(p)=sum_{u in U} v_u(D(p)) log u/log D(p).

On true terminals high above U this expression is zero as well (their shifted neighbor is a high prime), so the formula works on the entire large prime dyad. Each of these first-step stopped events contributes z a_U(p) to b_z(p), giving the nonnegative lower b_z(p)>=z a_U(p) on every root. By the independent finite valuations (1), with uniform integrability as proved there,

    v E_unif[1_{B_T} a_U(p)]
        -> pi_T sum_{u in U} log u E V_u
        = pi_T c_U.

The replacement of log D(p) by v in this mean is a relative 1+O(1/v) factor. Hence by (3)

    liminf eta_(X,z)(B_T)
       =liminf E_unif[1_{B_T} b_z]/E_unif b_z
       >= e^-lambda pi_T c_U/c_E.

Increase the fixed finite U through E\T; its c_U approaches c_E-c_T because c_E is finite. This proves (6). No simultaneous large-modulus estimate over U is required: each U is fixed before taking the root limit, and positivity then allows the final monotone lower.

On B_T, whenever b_z(p)>0, the quenched target probability remains exactly zero. Thus under the actual selected-root marginal, the probability that its quenched law is at l1 distance at least a_T from the annealed limit has the strictly positive lower (6). In particular one cannot explain the annealed cold limit by saying that the very weighting that selects such early paths makes their typical individual root law equal the mean. The obstruction comes from real local congruence classes of the same selected primes, not from a change of input population.

For example T={5}, a known endpoint, has pi_T=3/4 and c_E-c_T>0 since at least 7 is another known endpoint. This is a genuine finite-palette obstruction with no assumed new twin pairs. The constants can be kept for any finite proper T similarly.

## 4. A finer actual local Palm law at time one

There is also a direct conditional distribution for the original root valuations at the fixed event time one. For a specified genuine terminal endpoint t, fix any finite set of distinct prime labels U including t, and any bounded test phi of their valuation vector. For every positive fugacity, in the actual annealed positive-time law further conditioned on tau=1 and literal endpoint t, the law of the root valuations is weighted by the exact probability

    z v_t(D(p)) log t/log D(p).

The common scalar z cancels in this conditional expectation. Using (1), uniform integrability, and the dyad log normalization,

    E[phi(root valuations) | tau=1,T_hit=t, tilted]
      -> E[phi((V_u)_{u in U}) V_t] / E[V_t].              (7)

Thus the t-coordinate becomes its genuine size-biased geometric valuation, with probabilities

    Pr(V_t^*=k)= k t^(-k)/(t/(t-1)^2),   k>=1,

while all the other fixed coordinates remain independently distributed as in (1). To see the weighted convergence for any bounded phi, truncate V_t and all the remaining valuations at a fixed threshold, use the exact finite cylinder convergence, and then remove the truncation by the uniform integrability and tightness of the finite vector. The denominator is nonzero by E V_t>0. This is a local Palm law on the same actual roots, not a model in which all terminal labels are artificially inserted as factors.

For a finite endpoint set T instead of one t, the conditional valuation distribution is the mixture of these Palm laws with weights c(t)/c_T, as the weighted mean of the time-one probability to t is c(t)/v. This also proves a direct local signature of the nonconcentration in sections 2--3: the annealed mass of the first clock comes from a selected residue population, and the untouched roots with no such prime factor cannot reproduce it.

None of these results supply a new terminal endpoint or a positive time-zero lower. In particular a finite true endpoint set is consistent both with the annealed shifted-Poisson mixture and with the precise quenched failure established here; it is not a counterexample to the ordinary long-clock mixing laws or a solution of either original conjecture.
