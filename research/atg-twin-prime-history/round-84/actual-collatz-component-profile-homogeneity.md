# Round 84: spatial homogeneity of the actual Collatz orbit-component distribution

This is a consequence of the independently reviewed R83 paired affine coalescence proof and its fixed-affine-pair extension. It strengthens the local density-one repair statement into a uniform conclusion for **all bounded harmonic observables** and all actual integer orbit components. It still does not force the component of 1 to contain every positive integer.

Let n~n' mean ordinary Collatz eventual-orbit equivalence. Let Q be the countable set of these actual equivalence components of positive integers. A bounded harmonic function for the deterministic Collatz adjoint is exactly a function constant on Q. Denote by mu_{X;[a,b]} the probability measure on Q obtained by choosing an integer n uniformly from (aX,bX], where 0<a<b are fixed.

**Theorem.** For any fixed 0<a<b and 0<c<d,

    ||mu_{X;[a,b]} - mu_{X;[c,d]}||_TV -> 0 as X -> infinity.    (1)

Equivalently averages of every bounded real ordinary Collatz-harmonic observable over these proportional windows differ by o(1), uniformly over observables bounded by one even if the observable varies with X. In particular every positive-integer orbit component, and every union of them, has asymptotically the same relative frequency in all fixed proportional windows at a given scale, although that frequency is not shown to have a limit as the scale varies.

## 1. Actual affine coalescence implies approximate dilation invariance

By the fixed-affine-pair R83 consequence, each of the pairs n,n+1 and n,3n (also n,3n+1 and n,3n+2) belongs to the same ordinary orbit component for a density-one set of positive n. For n,2n the relation is exact for all n. Likewise n,2n+1 coalesce on a density-one set. All are affine pairs with slope ratios in 2^Z3^Z. These consequences may also be deduced for 3n from the odd step (3(2n+1)+1)/2=3n+2 and the fixed translation repairs. The exceptional count bounds are independent of the choice of a harmonic observable.

Given any union B of actual orbit classes, put b(n)=1_{n in B}. For t>0 define f_X(t)=b(floor(Xt)), with any value at floor(Xt)=0, immaterial on compact intervals away from zero. For each compact J in (0,infinity),

    || f_X(2t)-f_X(t) ||_{L1(J)} -> 0,
    || f_X(3t)-f_X(t) ||_{L1(J)} -> 0,                       (2)

uniformly over B. Indeed floor(2Xt) is 2 floor(Xt) or 2 floor(Xt)+1, and the two actual affine relations fail only on a density-zero set of original n= floor(Xt). The same statement for 3 uses one of the three possibilities 3n,3n+1,3n+2. The integrals are bounded by a constant times the exceptional proportions of those finitely many pairs among integers up to a fixed multiple of X, plus negligible interval-endpoint errors. This proves (2) without assuming any behavior on exceptional individual trajectories.

The argument works if B itself depends on X because the affine coalescence exceptions are independent of B.

## 2. A weak-limit argument yields uniform profile homogeneity

Suppose the difference of relative frequencies in the stated two windows were not uniformly o(1). Then take a sequence X_j tending to infinity and unions B_j of actual orbit components for which the difference is bounded away from zero. The associated functions 0<=f_{X_j}<=1 admit a weak-* L-infinity_loc convergent subsequence on (0,infinity), using a countable exhaustion by compact intervals (L1 on each finite interval is separable). Call its measurable limit f.

The uniform L1 invariances (2) pass to the weak limit: testing against an integrable compactly supported function and changing variable by the fixed multiplier gives

    f(2t)=f(t),  f(3t)=f(t)      almost everywhere.

Put g(y)=f(exp y), a bounded measurable function on R. It is invariant under translations log 2 and log 3, and their negatives. Their generated additive subgroup is dense in R, since log 2/log 3 is irrational by unique factorization. Translation is continuous in L1_loc, so g is invariant under every real translation as an L1_loc function. Such a function is constant almost everywhere (convolve with any smooth compactly supported approximate identity, for example). Hence f is almost everywhere constant.

The weak limits of the two proportional-window averages are therefore equal to that constant, contradicting the chosen nonvanishing difference. Floor endpoints contribute only O(1/X) to each frequency. This proves uniform equality of those window frequencies over all unions B. On a countable state space total variation is the supremum of event-probability differences over subsets, which are exactly the unions B here. Thus (1) follows; bounded harmonic-observable formulation follows as well.

## 3. Interpretation and precise limits

This is a statistical orbit-component transport theorem on the actual positive integers. It does not assume ordinary Collatz holds, and it does not merely match parity-prefix frequencies: the local inputs are actual ordinary-orbit equivalence certificates. The dilation group is the same 2,3 S-unit slope group arising in the preceding repair dichotomy.

But the weak-limit constant may depend on a subsequence and on the tested unions of components; it need not be zero or one. In general, bounded 0/1 functions can have fractional constant weak-* limits through increasingly fine oscillation on the rescaled window. The proof provides neither a pointwise identity of the different actual orbit components nor a uniform finite-time common arrival to 1. It does not prove that the measures mu_X are tight on a fixed finite set of components. Even a hypothetical unique invariant probability for the original map would not rule out escaping components, as shown in R83. Thus this statistical common orbit profile must not be mistaken for convergence of every trajectory.

The connection with ATG is in the distinction between actual averaged boundary/component laws and pointwise or essential-norm boundary support. The R83 nonterminal arrival operator B has a sup-column essential norm detecting twin infinitude, whereas (1) is an averaged harmonic-profile result for ordinary Collatz. Neither provides the other system's missing nonlocal condition. It is an explicit common-language theorem about harmonic observables, not an implication between the two conjectures.

## 4. An elementary quantitative rate

The preceding argument can be made quantitative at a modest inverse-loglog rate using the R83 repair tail; no effective Diophantine approximation theorem beyond elementary integer separation is needed.

Write L=log X, H=log L and epsilon_X=sqrt(H/L). The fixed-pair repair estimates give the L1 errors in (2) as O_J(epsilon_X), uniformly in B. This also holds for inverse multipliers 1/2,1/3 by change of variable, on any compact J away from zero. For any product word of length at most K in 2,3,1/2,1/3 whose intermediate multipliers stay in a fixed compact positive range, telescoping these four local estimates yields

    integral_J |f_X(s t)-f_X(t)| dt <= C K epsilon_X,       (3)

where s is the final multiplier. The bound is uniform even over smaller intervals J in the chosen compact range by the same encompassing-window error.

For every r in a fixed compact positive interval we can find such a product word whose final multiplier s differs from r relatively by O(1/log K), for large K. Indeed let alpha=log_2 3. Pigeonhole approximation with Q gives 1<=q<=Q and integer p with

    0 < delta=|q alpha-p| <=1/Q.

As the distinct positive integers 3^q and 2^p differ by at least one and p=O(Q), the nonzero delta is at least exp(-C Q). Take v equal to 3^q/2^p or its reciprocal so log_2 v=delta>0. Write log_2 r=k+beta, 0<=beta<1, with bounded integer k, and choose j=floor(beta/delta). The multiplier 2^k v^j has relative error O(1/Q) and can be written using O(Q exp(C Q)) factors of 2,3 and their inverses. Within each copy of v order the positive and negative logarithmic increments greedily, choosing the opposite sign to the current partial sum when possible. Their total is small and positive, so all partial sums remain bounded by a fixed constant: if one sign is exhausted, the remaining partial sums move monotonically to the small final sum. Across the j copies the final logarithmic increment is at most log 2. Therefore all intermediate multipliers stay in a fixed compact range. Choose Q a sufficiently small constant times log K. The factor count is then at most K and the relative approximation error is O(1/log K), as asserted.

For an interval J of length zeta in a fixed compact positive range, (3) and this approximation show that the averages on J and on rJ differ by at most

    O((K epsilon_X+1/log K)/zeta).                         (4)

To see the approximation part no pointwise continuity of f_X is needed: replacing sJ by rJ changes only a symmetric difference of length O(1/log K), and f_X is bounded by one. For comparing the original two fixed windows, partition each into consecutive geometric subintervals of ratio 1+zeta, leaving a remainder of length O(zeta). Each subinterval is a fixed-compact multiplier of [1,1+zeta], so (4) compares all their averages to the same one. Optimally for this estimate take K=L^(1/4) and zeta comparable to H^-1/2. The total error is O(H^-1/2), since K epsilon_X=o(1/H) and log K is comparable to H.

Thus (1) can in fact be stated with

    ||mu_{X;[a,b]}-mu_{X;[c,d]}||_TV << (loglog X)^(-1/2).

The implied constant depends on the fixed proportional windows, not on the chosen union of actual components. This is still an absolute averaged transport estimate, not a relative estimate on a rare individual component or a bound on all starting integers.
