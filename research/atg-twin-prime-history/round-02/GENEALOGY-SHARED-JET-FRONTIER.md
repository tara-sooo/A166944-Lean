# A shared genealogy jet measures an antichain, not an accumulated generation mass

This is one concrete test on the **same actual multiplicative genealogy**. It establishes a simultaneous exact positive contact of order log p on a single coefficient (when the supplied generation mass is large), and an order-log p ceiling on all contacts of this type. It does not rule out arbitrary noncommutative adelic tensors or yield twin-prime infinitude.

## 1. One true tree, one genuinely common jet

Use the signed integers `x_v=e(v)v` at every prime occurrence of the actual full-factor genealogy, with multiplicity. At each nonterminal parent the true relation is `x_v=2−prod_c x_c`, where c ranges over its actual prime children. Truncate the tree at depth k; earlier terminal occurrences are also leaves. Keep every occurrence separate in this **one** jet alphabet; the true zeroth specialization remains its actual signed value, even when two leaves have the same terminal color or prime label. No variable is reassigned according to the finite place. Write ℒ for the resulting leaves and d=|ℒ|. Since the fully expanded genuine genealogy has at most O(log p) leaves, so does every such truncation. Each nonterminal has at least two children.

Put one variable `t_ℓ` at each ℓ∈ℒ, starting from `P_ℓ=x_ℓ+t_ℓ`. Recursively set, in the actual tree,

    P_v=2−prod_c P_c.

This multilinear integer polynomial has `P_p(0)=x_p`. For every nonempty subset S⊂ℒ, call a node active when its subtree contains a leaf in S. Let F(S) consist exactly of the inactive children of active nodes. Equivalently these are the roots of the maximal subtrees disjoint from S. This is an antichain of the genuine tree.

The exact multi-Taylor coefficient of the **single** P_p is

    [prod_{ℓ∈S} t_ℓ] P_p = ± prod_{v∈F(S)} x_v.        (1)

There is no addition of other monomials on the right. At an active node the product expansion separates across its actual disjoint child alphabets, contributing the sign − and one coefficient per active child; an inactive child contributes exactly its true signed prime at t=0. Induction gives (1), including coefficient ±1 if every leaf is selected. The constant coefficient is the actual signed root prime, not this frontier expression.

In particular the first derivative at one leaf has product of the actual sibling roots of its path to the root. At a nonroot high prime q unique among the nodes of this truncated tree, q divides that derivative exactly when the leaf is in another child subtree of parent(q). It does **not** divide derivatives of all leaves outside the q subtree: for leaves that diverge higher, the relevant factor is a distinct actual prime ancestor of q, not its descendant product. The root label itself does not divide a nonconstant coefficient when it is unique. The difference between an actual prime r and its shifted composite child product `2−x_r` is crucial here.

## 2. Exact shared contact and its budget

For any antichain A of actual nodes with all labels ≥T, expand only the ancestors needed to expose A and stop elsewhere. The full remaining frontier E contains A. Telescoping the actual absolute child products gives

    prod_{v∈E} v = p prod_{u expanded} (|u−2e(u)|/u).

Every expanded ancestor is strictly larger than a selected descendant label, hence ≥T, and the number of expanded occurrences is O(log p) by the full leaf count. Since all other frontier labels are ≥5,

    Σ_{v∈A} log v ≤ log p + O((log p)/T).               (2)

For an arbitrary antichain, without a high-label restriction, the same argument uses each factor ≤7/5 and yields an O(log p) bound. In particular every coefficient of P_p has log absolute value O(log p); there are at most 2^d coefficients, so the Frobenius logarithmic height of its common coefficient array is O(log p) as well.

Let Q be the set of selected primes ≥T that occur **only once in this truncated tree**. All their valuations on any nonconstant coefficient in (1) are exactly the indicators of membership of the corresponding occurrence in F(S). Thus for every single chosen S,

    Σ_{q∈Q} v_q([t_S]P_p) log q ≤ log p+O((log p)/T).  (3)

For arbitrary nonnegative common probabilities π_S on the nonempty subsets S, summing this inequality gives

    Σ_{q∈Q} log q · Pr_{S∼π}[q occurs in F(S)]
                       ≤ log p+O((log p)/T).          (4)

This is a simultaneous budget; one cannot choose a separate optimizing S or π at each q and then use (4) as a joint lower bound. For one-leaf derivatives with common leaf weights the contact coefficient of q is precisely the weight of the sibling child subtrees inside parent(q), not one minus the weight of q's entire subtree. The statement is exact for the chosen genuine tree, even with nonuniqueness of smaller prime labels; uniqueness is only used to read the selected q flags without other occurrences.

There is also a **genuine positive shared contact** at the order of this budget. Let A_k denote the log mass of selected distinct high labels at generation k. For a k with A_k positive, truncate at this very generation. For each nonterminal parent at level k−1 choose **one actual child** to be active: take an unselected child if any is present, and otherwise take one of smallest label. Declare its other children inactive. Declare all earlier terminal leaves active. This fixes one nonempty S in the truncated tree. Every parent above level k−1 has some active descendant, so F(S) is exactly the unchosen children at level k. If a parent has a child below T (or any other unselected child), all its selected high children are retained. Otherwise all children are selected and high, and dropping only the smallest loses at most half their log mass. Thus the single actual coefficient in (1) satisfies

    (1/2) A_k ≤ Σ_{q∈Q} v_q([t_S]P_p) log q
                       ≤ log p+O((log p)/T).          (5)

If the supplied accumulated **high distinct label** mass over the first j generations is ≫j log p, some actual generation k≤j has A_k≫log p, and (5) attains order log p on one common scalar. Without that additional high-label mass hypothesis, the identical construction still attains at least half the *total* log mass of the selected generation (counting repeated labels with multiplicity), so cumulative total mass ≫j log p gives the same-order coefficient height; it does not by itself give a positive lower specifically for high labels. In neither case does this common jet produce j log p of simultaneous prime contacts. Its positive lower is saturated at the archimedean order already provided by the scalar product formula.

## 3. A common recoverable-label tensor check

Here is a more general way to see the issue for a genuinely labelled *sum* of the preceding jet coefficients, including nonflattening diagrams. Suppose on one fixed spatial format we form

    T=Σ_{S∈J} a_S E_S,

where the nonzero integers a_S are coefficients of the same P_p, the E_S are integral tensors of logarithmic Frobenius height ≤h₀, and the label S is recoverable by a **common integral projection on a physical leg** (disjoint label subspaces there). Such a construction does not isolate q-specific flags by giving the geometry different meanings at different places. It includes an explicit register of Taylor coefficient labels. For fixed tree, limit n→∞ in T^{tensor n}, grouping words by their common multiplicity vector m=(m_S) with Σm_S=n. Each group is one common projected subtensor

    T_m=(prod_S a_S^{m_S}) C_m,

where C_m is the integral word sum on the fixed format without scalar coefficients. The number of types is at most (n+1)^|J|, and `h∞(C_m)≤n(h₀+log |J|)` by the triangle inequality and the bound on the number of words. The geometric soft sum law and scalar invariance give some type m=m(n) with

    H(C_m) ≥ n H(T)−O_W(|J| log(n+1)).

The choice of type is common to all the selected finite places. For each q the integral projection gives `n P_{q,λ}(T)≥P_{q,λ}(C_m)−λ log q Σ_S m_S v_q(a_S)`. Apply the simultaneous adelic inequality to the **same** integral C_m, use local domination for its nonnegative omitted-place deficiencies, and sum over the selected q. Under the simultaneous adelic theorem the sum is taken in expectation over each local law. We obtain

    Σ_{q∈Q} E[H(T)−P_{q,λ}(T)]
     ≤ λ [h₀+log |J|+ max_S Σ_{q∈Q}v_q(a_S)log q]
     ≤ λ [h₀+log |J|+log p+O((log p)/T)].             (6)

after division by n and n→∞ (the fixed tree's finite |Q| times the type error divided by n tends to zero). Here the common type is fixed before averaging; this is not asserted for independently chosen realizations at different places. Formula (6) agrees with the direct archimedean norm budget; its point is that the explicit common recoverable type cannot accumulate a j-times larger deficit by adding separate q-wise selected subtypes. Since log |J|≤d log2=O(log p), this obstruction remains at order log p for h₀ of that order. It does not cover constructions with genuinely interfering, non-recoverable flags or different algebraic functions whose valuations are not the Taylor coefficients proved in (1).

**Conclusion of this one test.** The true full genealogy already provides a positive one-measurement log-budget contact via (5), and preserves true large-label uniqueness as actual q divisibility at a common integer coefficient. But the common Taylor-frontier mechanism cannot transport the accumulated ≍j log p generation sum into a similarly large local gain budget at height O(log p). No stronger conserved physical path measurement or genuinely shared noncommuting constant with the required amplification has been constructed here. Individual affine intercepts A_path in `x_p=A_path+B_path x_q` continue to depend on the actual branch; replacing them by independent flags chosen after seeing q does not repair the common-input problem.
