# A logarithmic power at each additional fixed depth in a twin-free window

Let f_j,G_j,Γ and the two-point sum C_j(B) be as in [the fixed-five note](fixed-five-history-correlation.md). For each **fixed** j≥2 there is c_j>0 such that, if there are no twin-prime endpoints in [B^{c_j},2B], then

    C_j(B) ≪_j B/(log B)^(j+1/4).                                  (1)

The same bound holds for the number of prime q in (B/2,B] with f_{j+1}(q)=1. In particular this bound holds eventually if twins are finite. Inferring an infinite set of twins still requires a lower bound. There is no uniformity in j; choosing a depth tending to infinity in (1) is not allowed. The unconditional depth-three upper bound on **false** pairs, without any twin-free window assumption, is O(B/log³B), not the stronger exponent 13/4 in (1).

## Proof

Put k=j−2. Every accepted pair in the stated window has a composite side m, with other side m+s, s=±2. Decompose the true integers:

    m=a₀ q₀,       q_i−2e(q_i)=a_{i+1}q_{i+1}    (0≤i<k),

where in each case the q is the largest prime factor of the integer just split. We keep only steps with a large such factor, as justified next. If this factor is in the indicated window its eligible neighbour is composite by hypothesis; thus every displayed a_i is at least 5. By nesting, q_i and every factor of a_i belong to G_{j−i}⊆G₂. The prime q_k belongs to G₂ even in the last step.

**Large factors; no growing cutoff.** Choose K>j+3 and c>0 from the depth-two Rankin bound (4) in the linked note. Working forward through the k+1 splits, charge each first failure of the condition “the largest prime exceeds Y^c” with Y the scale of the integer at this split. At the first step Y=B. At a later step fix signs and the preceding cofactors, put A equal to their product, and use Y=B/A. The input at this step is the original m divided by A with a bounded additive error: repeated division by integers ≥5 gives an offset bounded by a geometric series, plus at most two for the current eligible neighbour. Thus the input is in [Y/3,2Y], at most one original integer per value for this fixed prefix. On all surviving prefixes log Y≥c'_i log B, with c'_i>0 fixed: this follows inductively from the previous retained largest factor exceeding the previous Y^c. A constant-factor change of Y only changes the next fixed exponent by an arbitrarily small amount for sufficiently large B. Inductively take c_j smaller than, for example, (c/4)^(j+1) (also reduce c below 1/2). Every retained q_i and its eligible neighbour then exceed B^{c_j} and are ≤2B; the absence assumption is used only there. Rankin on G₂* at the first failed split costs O_j(Y/(log B)^K). Summing the reciprocal products of previous cofactors costs at most (Σ_{a∈G₂*}1/a)^(k+1), finite. This discards O_j(B/(log B)^K) pairs. It does not suppose that a large eligible factor on one level is statistically independent of the others.

**Large-factor chain sieve.** Fix a₀,...,a_k and all signs, t=q_k, A=∏a_i. The variable t ranges over an interval contained in [Y/3,2Y], Y=B/A with log Y≳_j log B on retained tuples. There are k+1 genuine prime linear forms q_k(t),...,q₀(t); the next form a₀q₀(t)+s must avoid every prime outside G_j; the last form t−2e(q_k) must avoid the fixed excluded residue classes 7,23 (mod 30). All these forms have distinct roots over Q. Indeed start with t, compose successively x↦a x+2e or x↦a x+s. The intercept divided by the leading coefficient changes at each composition by ±2 divided by the new leading coefficient. Each subsequent increment shrinks by at least a factor of five. The first nonzero increment between any two stages strictly dominates the sum of all later increments, and the absolute value of every normalized intercept so produced is at most 1/2; the normalized intercept of the last form t−2e is ±2.

The product Δ of the leading coefficients and all nonzero two-form determinants is at most (3A)^{C_j} in absolute value. At primes not dividing 6Δ the required forbidden roots are distinct. The first k+1 forms each give one root; the penultimate contributes another up to a set of finite prime reciprocal sum; the last contributes one at density 1/4. The elementary upper sieve from the fixed-five note bounds this fixed-cofactor count by

    C_j B/(A (log B)^(k+2+1/4)) · (1+log log(9A))^{C'_j}.

Neither a positive singular series nor primitivity is required for this upper bound: all exceptional roots can simply be ignored. The correction is summable in the cofactor tuples after the factor 1/A. For each 0<γ<1/4 the correction is O_j((1+log A)^γ) and the G₂* reciprocal log moment of this order is finite; use (log A)^γ≤Σ_i(log a_i)^γ. This removes even a growing power of log log B from the final bound. It proves (1).

For the single-prime version each q counted gives the adjacent pair (q,D(q)), in its lower-to-upper orientation, passing f_j on both. The prime-neighbour case is ruled out by hypothesis. The dyadic endpoints shift by at most two, costing O(1).

## The exact endpoint relation, even without the absence assumption

In a lower-to-upper oriented window, away from O(1) endpoints,

    Σ_{B/2<q≤B prime} f_{j+1}(q)
      = Σ_{B/2<n≤B, n=5 (mod 6)}
        f_j(n)f_j(n+2) [1_prime(n)+1_prime(n+2)] + O(1).

This follows directly from the same q↔(q,D(q)) adjacency and f_{j+1}(q)=f_j(q)f_j(D(q)). Thus (without a twin-free assumption) the false-prime part of G₄ has dyadic size O(B/log³B), by the depth-three result. For example, Σ_{q∈G₄, D(q) composite} (log q)^{1+ε}/q converges for 0≤ε<1. These are analytic comparisons; they establish no singularity for a Dirichlet series of true primes and no positive lower bound for the selected two-point sum.
