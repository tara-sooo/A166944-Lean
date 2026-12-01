# Sparse GRH comparison at the low cut

2026-12-01 JST. This continues [the quarter-power test](quarter-power-grh-terminal-test.md). Cauchy on the support of the test, rather than on all cells, further reduces the attainable error. There is a separate elementary advantage for a positive centered prime score.

Use the same slowly growing cutoff z=sqrt(log L), L=log X, admissible modulus P=L^o(1), undeleted true set C and N=|C| asymp X/[L(log z)^4]. Let h=X^(theta+o(1)) with fixed 0<theta<1, H=2h and the same guard of alternating H-blocks. Cut at y in [Y,5Y/4], Y=floor(sqrt(2X+1))+2, with J<<X^(1/4)/L^3. All parameters here concern this slow-rough population. For an arbitrary weight 0<=w_c<=1 of a complete retained phase-cell, allowed to depend on the entire fixed arithmetic forest, put
    u_s = sum_c w_c lambda_b r_c/N.
Let bars denote expectations over a uniform translate s mod 2H. The one-sided sparse GRH estimate is
    E_s sum_c w_c n_c/N >= (1-o(1)) ubar
                - L^(1+o(1)) sqrt(ubar/h) - O(X^(-1/2)L^o(1)).         (1)
For every fixed grid one may replace the coefficient L^(1+o(1)) by L^(2+o(1)) and omit the expectations. The o(1) multiplying ubar can be taken O(P/h+h/(XL)) in the main-term comparison. The constant and slowly varying logarithmic factors multiplying the square root are absorbed in the exponent notation. No sparsity or uniformity inside a cell is assumed.

Proof: write the log-weighted reduced-class discrepancy from Prachar divided by log(b-1) as e_c, retaining prime powers only in this intermediate quantity. The short-interval mean square summed over translated cells gives E_s sum e_c^2<<X. For a fixed shift the maximal argument in the preceding paper gives sum e_c^2<<X L^2. These arguments require only h<X^(1-o(1)) in the fixed theta regime; the intervals and all translations stay in a bounded number of dyadic ranges. Each nonempty admissible complete cell has r_c=h/P+O(1), lambda_b>=c/L, whence sum w_c^2<=sum w_c<<u_s N P L/h. Cauchy on the joint collection of shifts and cells gives, on dividing by N, the square-root error in (1), since X/N = L^(1+o(1)) and P=L^o(1). Replacing the arithmetic progression main h/P by r_c changes the main relatively by O(P/h). In converting the log-weighted prime sum to an unweighted lower count, use the largest possible log on the interval: this changes its main relatively by O(h/(XL)). The total prime powers with exponent at least two are O(sqrt X/L+X^(1/3)L) by the prime counting upper bound. Each contributes O(1) after unweighting and belongs to at most one cell for each shift. Normalized by N this is O(X^(-1/2)L^o(1)). Taking only complete guarded cells entails no rounding of whole blocks in the left side of (1).

## Consequences on successful and mixed cells

Use the rough top-one terminal list and success count r_c^+ as in the preceding note. Call a cell usable here when r_c-r_c^+<=lambda_b r_c/2. Take w to be its indicator, so ubar is the Euler-weighted mass of these cells, normalized by all prime starts N. In such a cell at most lambda_b r_c/2 actual primes can fail. Sum (1), subtract these misses, then subtract the fraction of listed prime tags on exit terminals, bounded by JM/N<<JH/X. This proves
    p_X >= (1/2-o(1))ubar - L^(1+o(1))sqrt(ubar/h)
                              - O(X^(-1/2)L^o(1)+JH/X).                 (2)
Here p_X is the true prime probability of a twin root at or above y. Choose
    h=floor(X^(3/8)L^(5/2)).
Both L^(2+o(1))/h (the squared-error coefficient) and JH/X are at most X^(-3/8)L^(-1/2+o(1)). Therefore **ubar >= X^(-3/8)** on unbounded scales would imply p_X >= (1/2-o(1))ubar there. The exponent 3/8 results from balancing 1/h against X^(1/4)h/X. The factor 1/2 stems from the permissible fraction of misses. This is a rarer sufficient signal than the quarter-power test, but it concerns cells with an explicit margin. A mere small positive contribution to the earlier clipped quantity need not meet that margin. A large mass of these usable cells would already make the ordinary rough list succeed beyond its own exit capacity. Neither that geometric input nor its prime conclusion is established.

For a test with arbitrarily mixed cells write d_c=r_c^+/r_c, D_s=sum_{B in C, retained}(f_s(B)-d_{c(B)}). Instead take w_c=d_c in (1). The exact identity #listed prime origins=sum_c d_c n_c+D_s, and a*sqrt(u)<=u/3+O(a^2), give at the same h
    p_X >= ubar/2 + E_s D_s/N - O(X^(-3/8)L^(-1/2+o(1))),             (3)
where ubar now denotes E_s sum_c lambda_b r_c^+/N. Thus (3) permits some negative centered correlation when a rough main is present. For a strictly positive centered signal alone there is a simpler bound: sum_c d_c n_c>=0 gives
    p_X >= E_s D_s/N - J M/N
exactly, with no need for a prime-distribution estimate of that nonnegative term. Even h=floor(L^2) is allowed for this last implication. The trivial M<=2h+1 then gives an exit penalty O(X^(-3/4)L^o(1)); fine phases still have many integers. In this alternative formulation a positive centered signal >=X^(-3/4)L^eps would suffice, but its amplitude and sign on such short phase progressions are wholly unresolved. This distinction prevents crediting GRH with a transfer when just positivity is doing the work.

Finally, if only twin infinitude is required, follow each tag to its ultimate root and use no cut. At h=floor(sqrt X L), a usable-cell mass ubar>=X^(-1/2)L^(1+eps) gives listed prime mass >=(1/2-o(1))ubar N by (1). Some shift has at least this many listed tags. Since one root can have listed tags in just one birth block of mass M<<NH/X, this forces >>L^eps distinct roots. This last criterion does not insist on a square-root record in the same slab. None of the three sufficient signals is currently a proved property of the arithmetic terminal map.
