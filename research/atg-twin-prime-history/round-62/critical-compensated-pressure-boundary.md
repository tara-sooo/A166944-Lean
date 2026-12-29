# R62: the critical moving compensated pressure tracks a real terminal-boundary window

This uses R61's terminal perturbation compactness. It gives a sharp continuity criterion and a real arithmetic localization on the critical terminal tilt scale. It does not supply noncontinuity or new twin primes.

Fix the 23-history weight w(p)=exp(-lambda F_23(p)) at any fixed lambda>0, completely multiplicative. As in R61, either a fixed signed-base primitive-root witness is unavailable, in which case the public #029 lower together with the classical nonterminal-zero upper already gives the true terminal lower >>X/log^2 X in every sufficiently large dyad; or the fixed exponent-one weighted matrix has the audited contraction. Work in the latter alternative. The boundary weight of w on every actual terminal prime is exactly one, irrespective of the size of E. The actual harmonic total V_*=sum_p w(p)/p is finite.

For an arbitrary moving exponent d=d_Y>0 with d_Y->0, let

    a_Y(p) = (w(p)/p) exp(d_Y (log p - B_Y(p))),
    V(Y)   = sum_(p>3) a_Y(p)  (extended nonnegative sum),

where B_Y is the literal high-terminal logarithmic mass, using the both-endpoints pair cutoff. On a high terminal p the exponential factor is exactly one. On a low terminal p it is p^d_Y. Define the exact real boundary excess

    T(Y) = sum_(p in E, max(pair(p))<=Y) (p^d_Y - 1)/p.           (1)

The following statements, along **any given sequence** Y->infinity, are equivalent:

    T(Y) -> 0;
    sum_(p>3) |a_Y(p)-w(p)/p| -> 0;
    V(Y) -> V_* .                                              (2)

The first implication is exactly the full l1 compactness of R61: the tilted terminal l1 discrepancy is T(Y), all the nonterminal inequalities hold, and the pointwise limit is w. The second is immediate. For the reverse, for each fixed prime the factor tends to one, since the fixed prime's finite stopped tree eventually lies below the cutoff. The negative discrepancy at p is at most w(p)/p. Consequently

    sum_(p>3) (w(p)/p - a_Y(p))_+ -> 0                          (3)

by the dominated convergence theorem on the convergent harmonic prime sum. On the other hand every positive difference on the low terminal part is exactly counted by T(Y). Thus T(Y)<=V(Y)-V_*+o(1) whenever V(Y) is finite, which proves the converse and also handles infinite V(Y) as nonconvergence. The equivalence is for fixed lambda; no small-temperature uniform limit has been interchanged.

There is a quantitative-in-the-topology consequence useful even if V(Y) does not converge. If along a sequence V(Y)>=V_*+epsilon for some fixed epsilon>0 (including infinite values), then liminf T(Y)>0 along that sequence. Otherwise a further subsequence with T(Y)->0 would violate (2). The threshold for this implication can also be read from the finite-height proof: choose the fixed contracting modulus and iterate, then the tail tolerance inside the quadratic induction, then the finite height. The finite number of Euler product perturbation steps at that height have a finite l1 continuity modulus for the terminal input in (1). Thus the needed boundary perturbation tolerance can be taken strictly positive, but no useful numerical value is asserted. This is an independent upper-side stability theorem for the *whole* pressure, not a lower for it.

## 2. Critical endpoint and a true near-height window

Put U=log Y and choose the specific critical tilt

    d_Y U = log U + loglog U.                                 (4)

The R61 unconditional-on-E-size convergence used the slightly smaller log U+(1-zeta)loglog U; (4) is the threshold where the generic twin upper sieve alone no longer makes the terminal discrepancy vanish.

Indeed the elementary terminal upper gives reciprocal mass O(u^-2) per fixed-width log-height interval near u. Hence the low-terminal tilt excess summed over log p<=U is at most a constant multiple of

    integral_1^(U+O(1)) (exp(d_Y u)-1) u^-2 du + o(1)
       << d_Y log(1/d_Y) + exp(d_Y U)/(d_Y U^2) = O(1).        (5)

The first-order small-u comparison and the exponential endpoint estimate are those of R61. The both-endpoints cutoff alters the last physical interval by at most a shift of size two; at this scale the omitted/different boundary contribution is negligible, or one can keep the exact cutoff throughout.

If the terminal dyad count is o(Z/log^2 Z) as Z->infinity, then (5) actually tends to zero: fix a large log-height u_0 after which the dyadic reciprocal bound has any prescribed small coefficient, pay the finite lower segment by d_Y->0, and then use the uniformly bounded integral. Thus (2) proves, in particular, the implication

    compensated whole pressure fails to converge at (4)
       ==> limsup_(Z->infinity) T_2(Z) / (Z/log^2 Z) > 0.     (6)

This is a natural-scale dyadic true-twin conclusion, not merely infinitude or a full power exponent. It follows without assuming the lower and is conditional on a real nonconvergence of the compensated pressure, which is NOT established here.

One can locate the genuine terminal mass near the corresponding moving cutoff. Suppose T(Y_i)>=delta>0 on a sequence. Choose A sufficiently large and fixed. The contribution to (1) from log p<=U-A/d_Y is bounded by

    O(d_Y log(1/d_Y)) +
    O(exp(d_Y U-A)/(d_Y (U-A/d_Y)^2)) = O(exp(-A))+o(1).

Indeed A/(d_Y U)->0 and the same elementary endpoint upper applies at this truncated endpoint. Thus for all sufficiently large Y_i at least delta/2 of the weighted sum comes from

    U-A/d_Y < log p <= U.

Each positive summand there is at most exp(d_Y U)/p = U log U/p. Consequently the actual high terminal reciprocal mass in this window is >>_delta 1/(U log U). The window has O(U/log U) ordinary dyads, each at log-height comparable to U. There must be one with endpoint count >>_(delta,A) Z/log^2 Z. Its scale satisfies

    Z >= (1/2) exp(U-A/d_Y) = Y^(1-O(1/loglog Y)),
    Z <= 2Y.

An endpoint in these dyads is associated with a unique lower twin endpoint within distance two (up to the fixed trivial small exception), so taking the same or an adjoining dyad gives the corresponding true twin lower. This is an actual terminal window inference, not a profile/marking surrogate.

A natural-scale lower in **all** sufficiently large dyads would conversely make (5)'s critical discrepancy bounded below (take a log-window of width 1/d_Y). Merely having a natural-scale lower along isolated dyads does not give that converse: one dyad contributes only O(log U/U) at (4). This distinction is essential, and the statement is not a claimed equivalence between limsup twin density and pressure nonconvergence.

## 3. Scope

The actual positive correction in R60 for fixed pressure and the moving-parameter joint harmonic law of R60--61 have not been shown to produce a nonvanishing excess in V(Y)-V_* at the fixed-lambda critical tilt (4). Pointwise convergence alone cannot yield this, and the small-lambda normal-order correction studied in R61 is a different limit, which can generate a typical excess without any new terminal. Thus the criterion clarifies the needed same-object pressure signal and its full natural-scale arithmetical consequence; it does not assert that the signal has been obtained. All uses of the primitive-root theorem retain the external #029 dependency already made explicit in R58.
