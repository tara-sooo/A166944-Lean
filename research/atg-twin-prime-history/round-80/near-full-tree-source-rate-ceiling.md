# Round 80: source-rate ceiling without a fixed selected-child height fraction

R78--79 produced genuine near-full joins and thus are outside the fixed theta<1 hypothesis in the R75 arbitrary-depth source-mixture theorem. This note proves a different, direct encoding upper bound. It applies even when selected child log-height approaches the entire parent height, and even with unary selected paths, provided the sum of the actual residual log-masses is o(log X), the selected leaves are large, and the same supplied source-type rates are used. No distribution theorem for actual parents is needed.

## 1. Hypotheses

Let L=log X, H=log L. Use the genuine six-unit prime tree with D(p)=p-2 epsilon(p). At a nonterminal actual prime p the literal prime factors of D(p) are its children, with multiplicity; terminal primes stop. Choose an arbitrary finite, nonempty selected subtree of an actual prime p in (X,2X], stopping at a selected nonterminal or terminal leaf as desired. Each selected internal vertex v has at least one selected true child occurrence, possibly repeated numerical labels in different positions. Define the **actual** residual integer a_v by

    D(p_v)=a_v product_{w selected child of v}p_w.

In particular if a selected nonterminal vertex has just one selected child occurrence, a_v>=5. There is no requirement that the selected children fill a fixed fraction less than one of the log height.

Suppose every selected leaf label q has log q>=u(X), with u->infinity (it may grow arbitrarily slowly). All ancestors in this tree have size at least that of their selected descendants, since nonterminal true prime factors of D(p) are strictly smaller. Assume an aggregate residual budget

    sum_{v selected internal} log a_v <= R(X)=o(L).         (1)

This includes the R79 fixed-join construction, and some much deeper near-full trees, but not a general actual history with a macroscopic uncontrolled remainder.

Let G be a fixed slope-compensated charge with |G(n)|<=C log n on six-units, complete-additive on products, and a bounded local nonterminal correction

    G(p)=G(D(p))+O(1).

Assume a fixed finite list of allowed true-prime leaf types t. A leaf q of type t satisfies

    G(q) >= -b_t log q,    b_t>=0,

and the number of actual primes of type t in any dyad (Y,2Y] with log Y>=u-1 is at most

    Y^(1-I_t+eta(u)),       I_t>=0,   eta(u)->0,

uniformly in such Y (fixed constants or fixed polylog factors can be included in eta). Suppose I_t>=c b_t for every allowed type, with c>0 fixed. This is the same kind of source-rate hypothesis used for the R75 construction families; it is not a hypothesis on every possible genuine history.

**Theorem.** For fixed delta>0, the number of true root primes p in (X,2X] admitting ANY such selected subtree obeying (1) and G(p)<=-delta L is

    <= X^(1-c delta+o(1)).                                  (2)

In particular, under the stated rate assumptions an inverse-log-density or X^(1-o(1)) population of roots with a fixed linear deficit cannot be produced by merely allowing arbitrarily deep near-full compositions.

## 2. Capacity and the size of the actual code

For an internal node with k selected child occurrences, telescoping the exact product relation gives

    log p_v = log a_v + sum_w log p_w + log(p_v/D(p_v)).

Since p_v>=exp(u), the last correction is O(exp(-u)). To avoid a circular bound on the number of vertices, use the potential log p-1/2. If k>=2 then

    (log p_v-1/2) - sum_w(log p_w-1/2) - log a_v
      = (k-1)/2 + log(p_v/D(p_v)) >=0.

If k=1 then a_v>=5, and for sufficiently large u,

    (log p_v-1/2) - (log p_w-1/2)
         = log a_v + O(exp(-u)) >= (1/2) log a_v.

Telescoping these inequalities yields

    sum_leaves (log q-1/2)
       + sum_branching log a_v
       + (1/2) sum_unary log a_v
       <= log p -1/2.

Here the branching sum includes every internal vertex of selected arity at least two. Thus K, the number of selected leaves, is O(L/u); the number of branching vertices is at most K-1; the number of unary vertices is at most R/log 5 by the actual residual budget. The total internal count J is consequently O(L/u+R)=o(L). The exact logarithmic telescope (now with all its corrections bounded by O(J e^-u)=o(L)) also gives

    sum_leaves log q + sum_internal log a_v = log p+o(L).    (3)

All these counts are on literal occurrences. Numerical identifications or repeated prime factors cannot invalidate them.

The charge telescopes along the same actual tree:

    G(p)=sum_leaves G(q)+sum_internal G(a_v)+O(J).

By (1), J=o(L), and the charge bound, the negative root condition implies

    sum_leaves b_{t(q)} log q >= delta L-o(L).

The supplied rate cone therefore implies

    sum_leaves I_{t(q)} log q >= c delta L-o(L).            (4)

## 3. Counting all shapes and residual words without a height-dyad overhead at unary nodes

A genuine root is determined by the selected ordered tree, its leaf labels, all integer residual cofactors, and the two-valued signs at its internal vertices: recursively reconstruct p_v=a_v product_w p_w+2 epsilon_v. Such a reconstructed integer need not actually be prime, but counting all of them gives a valid upper bound on the true roots. Choose any plane ordering of the literal tree; overcounting all plane trees is harmless.

The number of plane tree shapes with at most K+J vertices and their internal signs is exp(O(K+J)), hence exp(o(L)); the possible values of K,J add only a polynomial factor. Grid only the **leaf** heights into standard dyads and assign their types. The sum of their nonnegative dyad indices is O(L) by the actual mass telescope (3). Thus the number of ordered leaf dyad codes of length K is at most the stars-and-bars count binom(floor(C L)+K,K), times a fixed factor to the power K for the types. Summing K<=O(L/u) costs exp(O((L/u) log(2u)))=exp(o(L)) even when u grows more slowly than H. This sharper code-budget observation was independently supplied by the auditor. Importantly no dyadic grid is imposed on every unary vertex or residual integer.

For a fixed shape with J internal vertices, count the allowed ordered cofactor words directly:

    #{(a_1,...,a_J): a_i>=1, product a_i<=exp(R)}
       <= exp(2R) zeta(2)^J = exp(o(L)).

This elementary positive Rankin upper avoids an O(J H) overhead, which would not in general be o(L) for long unary chains. We have dropped the six-unit and internal consistency requirements, safely for an upper bound.

For a leaf dyad/type code with lower endpoints Y_i, the leaf label count is at most

    product_i Y_i^(1-I_{t_i}+eta(u)).

Retain only codes for which at least one genuine tree satisfying the hypotheses and negative root condition exists. On that actual tree, (3) gives sum_i log Y_i<=L+o(L); log Y_i differs from the actual log q_i by at most log 2. The fixed list of source rates and K=o(L) allow (4) to be transferred to the dyad lower endpoints with an o(L) error. The uniform eta(u) tends to zero, so this product of label upper bounds is at most

    exp((1-c delta)L+o(L)).

Multiplying the shape/sign, dyad/type and residual-word counts, all subexponential, proves (2).

## 4. Interpretation for the relaxed-Collatz transfer

The R78 and R79 near-full certificates really escape R75's original fixed theta premise, rather than only changing its notation. In particular one can now build actual high skeletons whose entire log-height is almost the chosen leaf mass. The present theorem shows a reason why that fact by itself does not amplify known fixed-linear rare source types into a dense fixed-linear root population. The source deficit cost survives the direct integer reconstruction code even when every selected parent is nearly filled by its children. There is no reliance on a generic independence, local-CRT model or an upper bound on aggregate internal log-height.

The theorem permits arbitrarily deep selected trees under its aggregate residual budget, including unary chains. It does NOT cover an architecture in which some selected leaves have bounded log-height, in which rare-source types with a better rate than the stated cone are supplied, or in which a macroscopic residual log-mass carries its own new large negative charge. Nor does it address a different nonlocal deterministic construction which proves infinitely many terminals without a dense low-history source. These are precisely meaningful directions in which an actual new two-ended construction would have to bring additional information. This is a paper counting theorem and no twin-prime lower is claimed.
