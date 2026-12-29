# R56: dimension-free history covariance and a genuine moving-charge separation at square-root scale

This uses the paper estimates of R55, at fixed commit 59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a, and their specified analytic inputs. It examines two concrete ways to use a growing list of actual internal labels instead of a fixed finite list. The first removes a dimension loss in the R55 variance-gap formula. The second constructs an unconditional (subject to the same external analytic inputs) arithmetic covariance separation, but at scale sqrt(log X), below the target log X/(loglog X)^B. Neither asserts new twin-prime supply.

## 1. Uniformity of the scalar estimates with bounded local reward

Write u=log X, and use the root sets P_X and A_X of R55. For the following family assume completely additive real F on the units modulo 6 obeys, with a fixed constant C,

    |F(q)| <= C log q,
    |F(q)-F(D(q))| <= C, 
    |F(q)| <= C on terminal primes.

The constants in the scalar R55 covariance-gap proof can be chosen from C and its fixed analytic/geometric parameters, without the individual function F. Here is the relevant audit of uniformity (this is not a new proof of the external analytic input).

- R04 normal-order, eqs. (2)--(5), uses a Fourier cutoff of F/(C' log X) with a fixed Fourier norm, and Hughes Theorem 3 uniform in the multiplicative function. The harmonic first-moment errors depend just on the displayed uniform bound. The slope c_F is bounded uniformly, by dividing its first-moment asymptotic by log X. The integral equation integrates an error with the same uniform bound from infinity. Consequently the first-moment convergence with any fixed exponent 1/2+eta is uniform over the family.
- In R54 charge.md the second-moment induction uses the same fixed slope bound, the first-moment error, the fixed upper sieve constants, and the uniform pointwise height bound for G=F-c_F log. The middle dyad coefficient 1/sigma, sigma=1+epsilon, is independent of F. The small end parameter is chosen to absorb that fixed strict margin. The starting scale can be fixed uniformly, since all non-M errors are from the stated upper bounds, and the finite initial ranges are then bounded by C' log q. Thus the second-moment bound O_epsilon(u^(1+epsilon)) can be made uniform.
- R55 transfer.md (1), (3), (5) and the repeated-power bounds are for arbitrary real tags of prescribed polynomial bounds (here the powers of G have that bound uniformly); the relative/additive-error and boundary constants are selected before the tag. The mean step (3)--(4) of covariance.md therefore has the same uniformity. The Cauchy estimates of its section 3 use only that mean, the uniform R54 moment, the fixed exponents alpha,tau,xi and the uniform local/terminal bounds. Shrink the positive delta once after selecting the fixed parameters. The same verification applies to the uniform prime/integer measures in variance-gap.md, sections 2--3.
- The conversion from slope to the *observable mean* in the variance-gap formula is by multiplication, using the uniform bound on c_F and the uniform mean error. No division by c_F is needed; in particular c_F=0 is allowed in this specific covariance-difference statement.

It follows in these hypotheses (and with those same external analytic inputs) that

    Var_P(F)-Var_A(F)
        = t_X (E_P F)^2 + O_C(u^(1-delta)),
    t_X = 2 T_2(X)/|P_X|,                                  (1)

where delta>0 and the implicit bound do not depend on the choice of F in the family. Changing F with X is therefore legitimate **if the displayed bounds are uniform for the whole additive function**, not merely on its current dyad. No claim of uniform high-order moments in their order is made.

## 2. All internal labels in one second tensor, without dimension loss

For any finite S of actual nonterminal prime labels, write V_S(n)=(F_q(n))_(q in S), where F_q counts literal visits to q in the full stopped tree, including the root when it is q, and forests are additive. For nonterminal q, its occurrence count is zero on *every* terminal prime. The total literal vertex count of a prime tree is O(log p) (R41 and R55); on nonterminals the local increment of a selected occurrence count is 1 exactly at its selected root and 0 otherwise. Thus for every real array |b_q|<=2, the scalar

    F_b(n) = sum_(q in S) b_q F_q(n)

satisfies all bounds of section 1 with an absolute fixed C, uniformly in S, its size, the labels, and b. This also works if a fixed finite number of separate bounded-local-reward observables such as Q is appended, with its coefficients in a fixed bounded range. The terminal values then remain uniformly bounded.

Write mu=E_P V_S and Delta=Cov_P(V_S)-Cov_A(V_S). Applying (1) and polarizing the two scalar tests (a+b) and (a-b) for sign arrays a,b in {+1,-1}^S, we obtain the uniform bilinear bound

    |a^T (Delta - t_X mu mu^T) b| <= C u^(1-delta).           (2)

For independent uniform sign arrays a,b the expectation of the square on the left is exactly the sum of squares of *all* matrix entries. Consequently

    ||Delta - t_X mu mu^T||_F <= C u^(1-delta).              (3)

There is no factor |S|. Taking expectation with the same sign array also gives the trace difference with this absolute error (not a bound on the nuclear norm). Formula (2) itself controls the sign-array bilinear norm. All means and variances here are ordinary empirical moments of the actual arithmetic populations. Since (3) is uniform one can choose S to contain all internal labels <=2X+2, or any X-dependent subset. No artificial independence of histories is used: the independent signs are an algebraic way of extracting the Frobenius norm from uniform scalar inequalities.

The norm of mu is bounded by O(u) because all literal visits sum to O(u) per root. If S contains 23, then ||mu||>=mu_23~c_23 u with c_23>0 from R55. Hence in this growing-dimensional actual vector a lower for ||Delta||_F at scale u/(log u)^B would still be sufficient, indeed equivalent to the indicated quantitative twin count along the chosen sequence as in R55. This makes such a test legitimate without a dimension-dependent error, but does not provide the lower.

## 3. A real moving-root charge supplies a square-root-scale gap

There is a different, unconditional separation of the two populations that can be seen at a smaller scale. Choose the fixed slope-zero real observable

    Y = F_23 - (c_23/c_Q) Q,

where Q is the full lower charge and c_Q>0 (R54). R55 positive.md and gaussian.md show that Y has a nondegenerate centered Gaussian limit when divided by sqrt(u), in the uniform prime dyad law, *without* a finiteness hypothesis on terminals. Indeed the slope is zero, its values at terminal primes are bounded, its local shift error is O(1/p) up to the fixed seed 23 (absorb that seed in the constant), and it is not proportional to log by the R55 independence argument. The second moments converge as well. In particular, if m=E_P Y, then

    M_X = E_P |Y-m| ~ sigma_Y sqrt(2u/pi),  sigma_Y>0.       (4)

This follows by convergence in law and uniform integrability, using the convergent second moments. Also m=O(u^(1/2-delta)) by the R55 mean estimate, and E_A Y has the same upper bound.

For each X separately choose the full additive occurrence reward

    B_X(n) = sum_(q in P_X, q nonterminal) r_q F_q(n),
    r_q = sign(Y(q)-m),

with sign 0 for a tie. All rewards are bounded by 1 and satisfy the uniform local bounds used above. The high-label geometry gives two exact facts for large X:

    B_X(p)=r_p on nonterminal p in P_X, and 0 on terminal p;
    B_X(n)=0 for EVERY composite n in A_X.

Indeed a genuine proper child of a prime p<=2X has size <=(p+2)/5<X, and every proper prime factor of a composite unit n<=2X is at most n/5<X. Thus no high label in P_X can occur there, even in later descendants. This is a literal high-root distinction, not a probabilistic sampling model.

Write rho=|P_X|/|A_X|~3/u. Direct conditioning on whether the integer root is itself prime now gives the exact cross-covariance identity

    Cov_P(Y,B_X)-Cov_A(Y,B_X)
      = (1-rho) E_P[(Y-m) B_X]
            - rho (m-E_A Y) E_P B_X.                      (5)

The first expectation is E_P[|Y-m| 1_(nonterminal)]. Removing terminal rows from (4) costs o(sqrt(u)) by their O(1/u) root frequency from the two-form upper sieve, bounded terminal Y, and the displayed mean estimate. The last term is o(sqrt(u)) since rho=O(1/u), |B_X|<=1 on the dyad and both means obey the same upper bound. Therefore

    Cov_P(Y,B_X)-Cov_A(Y,B_X)
                     ~ sigma_Y sqrt(2u/pi).                 (6)

This is a genuine arithmetically observable separation of the real populations, not the individual Euler independent model and not a positive covariance lower for each population separately. It comes from the availability of a *moving* internal-root charge. Its second tensor is the two-coordinate moving vector (Y,B_X), so its offdiagonal entry has this size. In the all-label vector of section 2 it is a bounded-coefficient bilinear test, not automatically a Frobenius lower of the same size (the sign vector defining B_X may have many coordinates).

The R55 terminal principal term on this entry is negligible: the slope of Y is zero, |E_P Y|=O(u^(1/2-delta)), |E_P B_X|<=1 and t_X=O(1/u). Thus (6) rigorously shows why one cannot improve the scalar covariance-gap remainder to o(sqrt(u)) uniformly over all bounded moving internal charges by simply extending the fixed-observable argument. This remains true even if twins are finite. It is smaller than u/(log u)^B for every fixed B, so it is not the missing independent lower. The unresolved amplification has an explicit size gap of approximately sqrt(u)/(log u)^B, and must distinguish this real nonterminal information from the rank-one terminal contribution rather than counting the moving-charge discrepancy twice.

For this particular high-root scheme the scale is also an upper, not just the achieved lower. For fixed Y and every local reward |r_q|<=1 on nonterminal q in the high dyad, the exact prime cross covariance has absolute value at most E_P[|Y-m|1_nonterminal], and the sign choice above attains it. Allowing a whole vector R_X of such high-root rewards with pointwise Euclidean norm <=1 cannot improve the Frobenius cross block beyond the square-root order up to arbitrarily small powers. Indeed for the full bounded-sign internal visit vector V_S, sign averaging the uniform R54 scalar second-moment bound gives E_P||V_S-E_P V_S||_2^2 <<_epsilon u^(1+epsilon), and the same integer estimate follows from (1). The elementary bound ||E[(V_S-mu) otimes (R_X-E R_X)]||_F <= (E||V_S-mu||_2^2 E||R_X-E R_X||_2^2)^(1/2) gives O_epsilon(u^(1/2+epsilon/2)); the reward-reward block is bounded. Here the Euclidean bound alone is enough for this cross-block **upper**. To apply the dimension-free scalar-sign covariance formula to the reward vector as well, its sign combinations must satisfy the uniform local reward bound (e.g. a pointwise l1 bound). Increasing the reward size to sqrt(u) changes the scalar hypothesis and the terminal/error normalization, and is not an amplification toward the required twin scale. This confirms the limited scope of (6) without an independent primality assumption.
