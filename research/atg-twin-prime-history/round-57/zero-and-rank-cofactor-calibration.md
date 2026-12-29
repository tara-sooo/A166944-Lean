# R57: true zero and all-internal rank estimators, with a common cofactor correction and a stronger composite-pair bound

We keep exactly the R55 root population P_X and its eligible gap-two neighbor D(p). The input from R56 is the sieve note `zero-history-largest-child-depth.md`: the 23-zero primes Z have O(X/L²) dyadic count, and those whose actual largest-child path has at least m edges have O_m(X/L^{m+2}) count. Write L=log X and H=log L, and E for true terminal prime endpoints (both signs). We also use the ordinary two-prime upper sieve for E, and the fixed-dimensional affine-form upper sieve in R04 (A). There is no hypothesis of infinitely many terminals or positive terminal density. The R56 tensor rank-union idea is used only with its actual triangular visit map. We sharpen its false-row upper and connect both estimators by the same genuine lower-height cofactor triple count.

## 1. A common positive semigroup envelope

Let S_0 be the semigroup of integers supported entirely on the actual terminal primes >3; let S_l for a prime l be the integers coprime to 6 whose nonterminal prime exponents are all divisible by l (zero included), with terminal exponents unrestricted. Also put
\[
 S_* = \{n:(n,6)=1,\quad v_q(n)=0\text{ or }v_q(n)\ge2
                    \text{ at each nonterminal prime }q\} .
\]
Thus S_0 and every S_l are contained in S_*. Membership in S_* is used only as a positive envelope. Every a in S_* decomposes uniquely as d b with d in S_0 and b squarefull, supported solely on nonterminal primes. (Squarefull means every prime divisor has exponent at least two.) All statements are counts of given multiplicative prime-label data, not a procedure for recovering factors.

The terminal upper sieve gives sum_{q in E,log q>T}1/q=O(1/(1+T)). Consequently S_0 has finite harmonic mass and tail O(1/T) at log d>T: expand its prime Euler product, and for fixed number j of prime factors a product with log d>T has a factor with log q>T/j; the remaining harmonic mass times j is summable (its Ω-exponential moment is finite since q≥5 and terminal reciprocal mass is finite). The squarefull part satisfies sum_b b^-3/4<∞ by its prime Euler product. Combining the two unique factors, splitting log a>T between them, proves
\[
 \sum_{a\in S_*}1/a<\infty,\quad
 \sum_{a\in S_*,\log a>T}1/a\ll 1/T,\quad
 \sum_{a\in S_*}(1+\log a)^\xi/a<\infty\quad(0\le\xi<1).           \tag{1}
\]
The analogous facts for S_Z={a:F23(a)=0,(a,6)=1} are R56 (3),(4). They follow there from the same actual sparse-prime reciprocal upper. All constants are fixed; the bounds for S_* do not depend on l.

For any fixed A>0 take sufficiently small fixed δ_0>0. The number of S_* integers n≈X with largest prime ≤X^{δ_0} is O_A(X/L^A). Indeed with t=A H/L, Rankin bounds it by O(X^{1-t}) times the truncated Euler product at exponent 1−t. The squarefull part is uniformly bounded for small t. For the terminal primes, summation by parts and their reciprocal tail give sum_{q≤X^{δ_0},q in E} q^{-1+t}≤O(1)+O(t e^{t δ_0 L} log(1+δ_0 L)), bounded if Aδ_0<1/2. The higher powers are uniformly convergent. The same fixed-exponent small-factor deletion holds for S_Z as proved in R56. In S_* any nonterminal prime ≥X^{δ_0} must occur twice, so all n with such a repeated large factor are O(X sum_{q≥X^{δ_0}}q^-2)=O(X^{1−δ_0}). Thus outside negligible exceptions every S_* row in the dyad has a largest prime q terminal and ≥X^{δ_0}. Write n=a q. For composite n the cofactor a≥5 belongs to S_*, and q is its genuine largest prime. These reductions are actual integer upper counts and can be used also when n is p's eligible neighbor (a shift with at most two preimages). They are uniform in the rank place.

## 2. The real rank union, and an improved false-composite intersection

Use the tensor R56 truncated internal occurrence vector C_B, with B=(2X+2)/5. The prime label q on the internal (nonterminal) support has its own occurrence equal to one, and all other occurrences at strictly smaller labels. Hence the triangular linear map from internal raw factor exponents to occurrence counts has unit diagonal over Q and over every F_l. For every composite n in the relevant dyad (n or n+2 with n≡5 mod6), all prime factors and descendants are ≤B. If both n and n+2 are composite their raw factor supports are disjoint because gcd(n,n+2)=1. Equality of their truncated vectors over Q therefore requires all nonterminal raw exponents on both sides to vanish; over F_l it requires them all divisible by l. These are exactly S_0 and S_l respectively. If either side is prime, its own label lies above B; the stopped recurrence gives equality of the two truncated vectors (when both are prime both have zero internal counts). Rank one of the two augmented rows (1,C_B(n)),(1,C_B(n+2)) is precisely equality, since both first entries equal one. Thus, writing R_v(X) for the number of rank-one centers over v=Q or F_l, N_− and N_+ for the actual lower and upper prime endpoint counts on those centers, and T_2(X) for twins with lower endpoint in the dyad,
\[
 R_v(X)=N_-+N_+-T_2(X)+B_v(X),                              \tag{2}
\]
where B_v is nonnegative and counts only composite-composite centers with both sides in the corresponding subsemigroup of S_*. We prove the somewhat stronger uniform correlation upper
\[
 \boxed{\qquad B_v(X)\ll X/L^{7/2}.\qquad}                  \tag{3}
\]
This improves the earlier O(X H^C/L³) union error and does not use a lower bound for E.

Set η=L^-1/2 and choose a fixed large A, say A=10, with ε=η/(100A). First discard the fixed δ_0 exceptional rows of §1, choosing their smooth deletion A very large. Thus largest prime p in a S_* row is terminal and ≥X^{δ_0}, a fixed positive-power threshold. We show that all rows having largest prime ≤X^{1/2+η} cost O(η X/L³+X/(η L⁴)) plus negligible terms. The following three checks handle the moving thresholds rigorously.

* Small factor part. Let d consist of all prime powers of n whose primes are ≤X^ε. The reciprocal tail of this exact small-factor submonoid for d>X^η is O(L^-A). In fact use t=A H/(η L), so X^{-η t}=L^-A. The truncated terminal Euler product at exponent 1−t is bounded: the same sum as in §1 is ≤O(1)+O(t e^{t ε L}H)=O(1) since e^{t ε L}=L^{1/100}, t→0, and η=L^-1/2. The squarefull component Euler product is uniformly bounded as well. This proves the reciprocal tail by Rankin. Since the largest terminal p≥X^{δ_0} exceeds the small cutoff, the cofactor a=n/p has the very same small-factor part; sum its reciprocal mass over d>X^η using (1) for the remaining cofactor. For each a, the actual pair p,p±2 of terminal primes is counted by O(X/(a L²)), since p≈X/a≥X^{δ_0} and the two-form sieve logarithm is comparable to L. Thus the actual number of such rows is O(X/L^{A+2}). This does not assume any asymptotic count for a terminal pair.

* Number of large factors. Remove every repeated prime >X^ε, counting at most O(X sum_{q>X^ε}q^-2), a negligible exp(−ε L) fraction. All remaining factors above X^ε of a S_* row are now distinct terminal primes. We only need this deletion when the largest p≤X^{1/2+η}. If there are ≥3 large factors in that case, its cofactor a=n/p is ≥c X^{1/2−η}, and its large-factor part (the primes >X^ε) is ≥c X^{1/2−2η} since the small part d≤X^η. Write k≥2 for the number of those distinct large terminal factors in a. At least one q has log q≥c_1 L/k for some fixed c_1>0, and there is another r>X^ε. The true terminal reciprocal tail for these two distinguished factors is O(k/L) and O(1/(ε L)), respectively. The remaining k−2 factors have reciprocal sum at most h_{k−2} of the whole terminal semigroup, with sum_k k h_{k−2}<∞ by its Ω-exponential moment; the small part has finite harmonic mass. Sum these upper products over k, selecting one distinguished q and one other r (any actual cofactor has such a representation). This bounds the harmonic mass of these actual cofactors by O(1/(ε L²)). For each a, terminal p≈X/a≥X^{δ_0} costs O(X/(a L²)), giving O(X/(η L⁴)). No independence of the prime factors of a is used; only the positive overcount by actual factor choices. In particular no growing-dimensional sieve is needed.

* Balanced strip. After these deletions the small-factor part d≤X^η and there are at most two distinct large terminal factors. If the largest p≤X^{1/2−η}, their total product times d is ≤X^{1−η}<X, impossible. If largest p is between X^{1/2−η} and X^{1/2+η}, there must be exactly two large factors (one alone with d≤X^η is too small). Write n=d p q, where q is terminal and lies between c X^{1/2−2η} and C X^{1/2+η} by the actual dyad and maximality. The reciprocal mass of terminal q in this moving strip is O(η/L+1/L²): cover by O(η L+1) dyads at log height comparable to L, each with terminal reciprocal mass O(L^-2). For each d,q use the terminal pair sieve for p at log comparable to L and sum d harmonically by (1). This costs O(η X/L³+X/L⁴). All constants in this balanced strip main are fixed, not deteriorating like an inverse η power.

Apply these deletions to both n and n+2. For surviving false centers let n=a p, n+2=b r with largest terminal primes p,r>X^{1/2+η}. Both cofactors are ≥5, odd and coprime (indeed gcd(n,n+2)=1), in S_*, and ≤O(X^{1/2−η}). Fix a,b and the two terminal signs. The equation a p+2=b r gives one class for p mod b, and both p,r are integral affine forms in a common variable ranging over an interval of length O(X/(ab)), with X/(ab)≫X^{2η}. The four actual prime forms p,p±2,r,r±2 have distinct rational roots: imposing p=0 or p=±2 at a root of the r forms would force a=1, b=1, or b=|a±1|, the latter impossible since a,b are odd. The coefficients and nonzero determinants have size (3ab)^{O(1)} (take p_0 in [0,b) and r_0=(a p_0+2)/b). The singular factor in the fixed four-form sieve is at most (1+loglog(3ab))^C, by the usual divisor reciprocal bound; primes whose roots fill the modulus give zero count. Thus R04 (A), now with log interval length at least c η L, bounds actual pairs for fixed a,b by
\[
 O\left(\frac{X}{ab\,\eta^4 L^4}(1+\log\log(3ab))^C\right)
\]
plus its negligible interval-length power error, which is absorbed into the same upper bound since ηL≫H. All tested prime values are larger than the sieve cutoff. If at least one of a,b is ≤X^{δ_0/2}, the other is at most O(X^{1−δ_0}) by the fixed largest-factor threshold; hence X/(ab)≥c X^{δ_0/2}. Use the true logarithm ≫_{δ_0}L here and sum the singular factors by (1), giving O(X/L⁴). If both a,b>X^{δ_0/2}, their genuine reciprocal tails are each O(1/L) by (1), and the singular factor is uniformly O(H^C) since a,b≤O(X). The displayed short-interval upper then sums to O(X H^C/(η^4 L⁶)). Summing the previous deletions gives O(η X/L³+X/(η L⁴)+X/L⁴+X H^C/(η^4 L⁶))=O(X/L^{7/2}) for η=L^-1/2, as asserted. The proof uses the *actual simultaneous prime terminal partner tests* at p and r in the short cofactor part, rather than two unrelated terminal densities. No equality case of an unproved twin asymptotic is used.

## 3. Prime-source false atoms and the same actual cofactor correction

For p in P_X use the tensor prime-source rank test with augmented rows (1,0),(1,C_B(p)); let Z_v denote its rank-one count. By the genuine recurrence and triangular map it contains every large terminal root, and a nonterminal passes precisely when the composite D(p) belongs to S_0 (over Q) or S_l (over F_l), hence to S_*. The exceptional smooth/high-repeat cases of §1 cost o(X/L^A) for chosen large fixed A. In the remainder D(p)=a q with q terminal largest at height ≥X^{δ_0} and a≥5 in S_*. For fixed a, the three actual forms q,q±2,a q±2 have distinct roots: a≥5 prevents any coincidence. Their variable has log-height comparable to L. Its singular factor is bounded by (1+loglog(3a))^C using the same nonzero-slope/determinant criterion as in §2, so the uniform count per cofactor is O(X/(a L³) (1+loglog(3a))^C). The sum over genuine a is O(X/L³) by (1), with no growing H loss. This proves
\[
 Z_v=|E\cap P_X|+O(X/L^3)\quad\text{uniformly in }v.              \tag{4}
\]
R56 sieve gives the corresponding fixed-label count Z_{23}=#{p in P_X:F23(p)=0} with the same error. We can calibrate them *on the same root population*, not just say that each estimates twins independently.

Fix 0<θ<1 and cutoff A_0=exp(L^θ). For a≥5 define the actual cofactor triple count
\[
 T_a(X)=\#\{q\in E:\ p=aq+2e(p)\in P_X\},                       \tag{5}
\]
where p must be a true prime in an eligible sign (so D(p)=a q) and each real ordered occurrence of q,p is counted. Equivalently use the two signs for p with its actual class modulo 6 and the genuine terminal partner condition at q, not a guessed factor-supply density. In all applications a is prime to 6. For a≤A_0, q≈X/a is automatically much larger than a and is the unique largest factor of D(p). The true shift is composite since a≥5. Thus no root is double counted over such a,q. For every fixed 0<ξ<1, the cofactor tail above A_0 in the three-form upper is
\[
 \sum_{a>A_0\,,\ a\in S_*} \frac{(1+\log\log(3a))^C}{a}
             \ll (\log A_0)^{-\xi},                             \tag{6}
\]
using (1), increasing the moment exponent to any fixed value strictly between ξ and 1. The identical bound is valid for S_Z by R56. The q polynomial-height exceptions for those tails were paid by their respective smooth deletions; the R56 nonterminal F23-zero roots with largest-child depth at least two are O(X/L⁴). All remaining nonterminal Z23 roots have largest child q terminal and F23(a)=0 exactly. Consequently, with S_v=S_0 or S_l as appropriate, we obtain the uniform genuine comparison
\[
 \begin{split}
 Z_{23}&=|E\cap P_X|+
            \sum_{5\le a\le A_0} 1_{a\in S_Z} T_a(X)
                     +O(X/L^{3+\theta\xi}),\\
 Z_v&=|E\cap P_X|+
            \sum_{5\le a\le A_0}1_{a\in S_v} T_a(X)
                     +O(X/L^{3+\theta\xi}).\end{split}          \tag{7}
\]
The sums are over the actual prime-to-six cofactors. These identities count the same real dyadic prime roots; their terminal terms cancel in Z23−Z_v, leaving the single signed combination of the very same actual triple counts with coefficient 1_{S_Z}(a)−1_{S_v}(a) and the improved error. In the rational place S_0⊂S_Z, so these cofactor correction coefficients are nonnegative. There is no claim of a corresponding inclusion in finite characteristic. Small terminal labels may be known, but (5) requires new actual high terminal q and a genuinely prime predecessor; a main or lower for these triple counts is not inferred from their coefficients. In particular this calibration does not create a new independent lower for Z23 or Z_v.

For comparison across characteristics, Z_Q⊂Z_l and R_Q⊂R_l exactly. For a row in the difference, some nonterminal exponent is at least l on an actual integer D(p), n or n+2; hence the difference is bounded by O(X sum_{q≥5}q^-l) = O(X·5^{-l}), counting multiples and shifts (for l≥2). The uniform rank false bounds (3),(4) may be used instead for small l; for moving l≫log L this direct power indicator gives arbitrarily small logarithmic error. This uses actual supplied exponent incidences, not an algorithm for finding them.

## 4. Consequence and limit

Equations (2)--(4),(7) give a quantitatively sharper common-population union/zero comparison. In particular N_-+N_+−R_v = T_2(X)−B_v with 0≤B_v≪X/L^{7/2}, and Z23−Z_v is explicitly calibrated by (7). A lower of order X/L² on that rank-union deficit would still imply the corresponding genuine pair lower; our actual upper on the false intersection does **not** give an independent upper R_v≤N_-+N_+−cX/L². Independent rank bounds from the triangular map alone cannot supply this missing deficit, because the rank-one union already contains both entire true prime event sets. The new progress is the log-free and improved false-row arithmetic, and the common subpower cofactor correction with a power-log smaller error, not another equivalent unproved positive criterion. All analytic estimates are paper results with the stated earlier external inputs; no twin-prime infinitude is asserted.
