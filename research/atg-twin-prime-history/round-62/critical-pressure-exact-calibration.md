# R62: exact critical-window calibration of the true compensated pressure at small fixed amplitude

This is an arithmetic refinement of the R61 compactness and the critical-boundary criterion in this round. For a tunably small fixed critical boundary amplitude, the actual full prime pressure equals that true terminal amplitude up to an error tending to zero, even when the amplitude itself does not tend to zero. The proof uses a real three-prime upper sieve for the entire terminal forcing before linearizing in the remaining nonterminal errors, not just an unrestricted monoid majorant. No positive value of the pressure excess is established.

Fix lambda>0 and the actual w(p)=exp(-lambda F_23(p)). Write g(p)=w(p)/p and extend completely multiplicatively to units modulo 6. Use the fixed exponent-one contracting signed matrix from R61 (if the needed primitive witness does not exist, the genuine natural-scale terminal lower already follows there). Thus the full weighted harmonic Euler product Z=sum_n g(n) is finite, the fixed modulus Q can be chosen, and there is a positive vector psi on its unit states with

    M_g psi <= r psi,   0<r<1,   1<=psi<=Psi.

For example take psi=(I-M_g/r)^(-1)1 after choosing r strictly between the spectral radius and one. This is a fixed norm depending on lambda, not a norm uniform as lambda tends to zero.

For Y growing, take U=log Y and a fixed real A (eventually taken sufficiently large and positive), and put

    d U = log U + loglog U - A,   s=1-d,
    g_Y(p)=w(p) exp(-d B_Y(p)) p^(-s).

Here and below d>0 for all sufficiently large Y. Let T=T_A(Y) be the true low-terminal excess of R62 boundary criterion, namely

    T = sum_(t in E, larger endpoint of its pair <=Y)
                  (t^d - 1)/t .

The elementary twin upper sieve and the terminal cutoff bound give

    0<=T <= C e^(-A) + o(1).                                  (1)

We prove, for A sufficiently large depending on the fixed w and matrix norm,

    sum_(p notin E,p>3) |g_Y(p)-g(p)| = o(1),                 (2)
    sum_(p>3) g_Y(p) - sum_(p>3) g(p) = T + o(1),
    sum_(gcd(n,6)=1) g_Y(n) = Z exp(T+o(1)).

The sums on the shifted side are finite as a consequence, not an input. The o(1) is for each fixed A,lambda as Y tends to infinity. The small fixed amplitude is only needed to preserve the fixed reference linear contraction; the conclusion is an exact asymptotic for each such fixed A.

## 1. Separate the complete changed terminal boundary

At a nonterminal prime the actual recursion for both weights is

    g_Y(p) = ell(p) (D(p)/p)^s prod_(q|D(p)) g_Y(q)^(v_q),
    g(p)   = ell(p) (D(p)/p)   prod_(q|D(p)) g(q)^(v_q),

where ell(p)=exp(-lambda*1_(p=23)). The high-terminal reward has no local defect at a nonterminal.

Define a new completely multiplicative reference b=b_Y by filling in the entire changed boundary:

    b(t)=g_Y(t) for t in E;        b(q)=g(q) for q notin E.
    delta(t)=b(t)-g(t)>=0 on E,   sum_(t in E) delta(t)=T.

This b is only the linearization reference, not a new alleged solution of the recursion. By the uniform elementary Euler bound, since b(q)<=q^(-.9) for large Y and sum_q (b(q)-g(q))=T,

    Z_b=sum_a b(a) <= Z exp(C T),      Z_b-Z <= C Z T

when T is sufficiently small. The second identity uses the elementary Lipschitz bound for -log(1-z) on the indicated range and nonnegativity.

We first control the actual residual of b as a reference on the nonterminal primes. This residual contains the entire terminal perturbation, including two or more changed terminal factors, not just its first-order contribution with the old cofactor g.

## 2. All terminal forcing into actual nonterminal primes is vanishing

By a positive product telescoping upper,

    |prod_(q|D(p)) b(q)^(v_q) - prod_(q|D(p)) g(q)^(v_q)|
       <= sum_(t|D(p), t in E) v_t(D(p)) delta(t) b(D(p)/t).

For each actual terminal child t contributing to this upper, its real partner t+/-2 is prime and its actual nonterminal parent p=a t+/-2 is prime, with a>=5, prime to 6. (As p is nonterminal, D(p) is composite.) The three linear prime forms t, t+/-2, a t+/-2 have distinct rational zeros. The elementary upper sieve, uniformly for t in a dyad of height R and fixed a, gives

    O((R/log^3 R) S(a) + R^(.6)),

where one may take S(a)<<(1+loglog(3a))^C. This follows from the same fixed three-form singular-product and integer rounding bounds as R56/R57; its coefficients may depend on a but the rounding count is uniform, and all tested prime values exceed the chosen small sieve cutoff.

Multiply by the actual terminal perturbation delta(t)=(t^d-1)/t on the low side of the cutoff and zero on the high side. For a fixed a the resulting bound, summing the t dyads up to Y, is at most a constant times S(a) times

    O( integral_1^(U+O(1)) (exp(du)-1) u^(-3) du + d )
      = O( d + exp(d U)/(d U^3) ),

plus the negligible rounding sum, absorbed here. The integral estimate follows by splitting at 1/d and applying the elementary exponential endpoint upper to the remaining segment. The finite low dyads and the interval rounding near Y cost o(1), and at the critical scale exp(dU)/(dU^3)=O(e^(-A)/U). Both terminal and parent signs give a fixed number of upper sieves.

Now sum the cofactor bound with b(a)(Omega(a)+1), which covers every v_t(D(p)). We claim the modest moving cofactor bound

    sum_a b(a) (Omega(a)+1) S(a) <<_lambda (1+log U)^C'.       (3)

Here is a proof that does not assume tightness of the changed terminal measure. Normalize b by its bounded Euler product Z_b into the countable monoid probability on ordinary units (independent geometric prime exponents with parameters b(q)). Omega has uniform exponential moments because sum_q b(q)=V_*+T is bounded and sup b(q)<.3 for large Y. Set W(q)=(1+loglog(3q))^C, increasing C harmlessly. The inequality log a=sum_q v_q(a)log q gives

    S(a) <= C'[(1+log(Omega(a)+1))^C + sum_q v_q(a) W(q)].

The first contribution to (3) is bounded by the uniform Omega moments. For the second, independence of the *Euler monoid measure* yields E[(Omega+1)v_q] <= C b(q), by the standard geometric first and second moments and the bounded mean total Omega. This is a calculation of a positive harmonic envelope, not independence of real child primes. Thus it suffices to bound sum_q b(q) W(q). Its g part is finite from the fixed weighted prime count O(X/log^2 X) and partial summation (any (log q)^xi moment with 0<xi<1 suffices). The newly added delta part is bounded by T*(1+log U)^C, since every changed terminal prime is at most Y. This proves (3).

The total terminal forcing into actual nonterminal p is therefore

    O_lambda((1+log U)^C' [d + exp(d U)/(d U^3)]) = o(1).

Multiplication by the fixed Psi norm is harmless. The signed-height distortion |(D(p)/p)^s-D(p)/p| times the limiting g(D(p)) is O(d/p^2), with convergent sum. Hence the complete residual

    R_Y(p) = |ell(p)(D(p)/p)^s b(D(p)) - g(p)|

has total weighted l1 mass o(1) on nonterminal primes exceeding the fixed modulus. This is the actual arithmetic improvement: merely bounding the terminal perturbation by an unrestricted Euler product would give O(T) rather than o(1). The genuine third prime form matters.

## 3. The remaining nonterminal errors contract

Now put e(q)=|g_Y(q)-b(q)|. This error is identically zero on all terminal primes, since b shares the changed boundary. For nonterminal p,

    e(p) <= R_Y(p) + ell(p)(D(p)/p)^s
                       |prod g_Y(q)^(v_q) - prod b(q)^(v_q)|.

Expand the last product about b. Its first-order terms are sum_(q|D(p)) v_q(D(p)) e(q) b(D(p)/q), and all higher marked-error terms form a positive Taylor remainder.

The cofactor matrix M_b differs from M_g by nonnegative entries. Each row of the difference has sum at most Z_b-Z=O_lambda(T), since all coset-restricted cofactors are disjoint subsets of the monoid. Hence

    M_b psi <= (r+C_lambda Psi T) psi.

Select the fixed A in (1) large enough that T is sufficiently small; after doing so this gives a strict contraction (say r_0<1) for all large Y.

For a high child q>P and nonterminal parent p, with fixed large P containing all the modulus primes, D(p)=a q, a>=5. Without multiplicity, this is the exact arithmetic edge of M_b with cofactor weight b(a). The ratio (D(p)/p)^s is <=1+O(1/P) on these edges. The extra multiplicity v_q(D(p))-1=v_q(a) costs at most

    Psi sum_a b(a) v_q(a)=Psi Z_b b(q)/(1-b(q)).

Every error q is nonterminal, so b(q)=g(q)<=1/q. By taking P large after the fixed matrix choice and amplitude tolerance, distortion and multiplicity together preserve a fixed strict margin r_1<1 in the weighted high-child bound. First-order terms from q<=P cost o(1): their pointwise errors tend to zero on the finite range and the cofactor sums/occurrence moments are uniformly bounded by the full b Euler product.

For each height h let H_h be the sum of e(p) over nonterminal primes p>P of height at most h, with psi at the normalized residue. Let e_low=o(1) be the unweighted error on p<=P. Then the total eligible child error entering height h is <=H_(h-1)+e_low. For sufficiently small total child error the aggregate higher marked-error remainder is

    O((H_(h-1)+e_low)^2).

In detail, the map p->D(p) is injective, and one upper bounds by the weighted full monoid Taylor remainder of the product A(tau)=prod_q (1-b(q)-tau e_(h-1)(q))^(-1), 0<=tau<=1, on child primes of height at most h-1. Here e_(h-1) is zero outside that range. We have b(q)+e(q)<=max(g_Y(q),2b(q))<.5 uniformly for large Y. The first and second logarithmic derivatives are O(sum e) and O((sum e)^2), respectively. As long as sum e is small, the product is O(Z_b), which is bounded independently of height. This gives the asserted quadratic bound including prime repeats.

Combining this with the vanishing actual residual of section 2, the high-child contraction, and the low-prime contribution, gives fixed constants C_1,r_1<1 and eta_Y->0 with

    H_h <= r_1 H_(h-1) + eta_Y
                         + C_1 (H_(h-1)+e_low)^2.

The recurrence is only used in its valid small-error interval. Since H_0=0, an elementary height induction bounds H_h by K(eta_Y+e_low^2) for one fixed sufficiently large K and all large Y. Thus supremum_h H_h=o(1), giving the asserted entire nonterminal l1 error and finiteness of the shifted prime sum. This proof does not assume that the actual terminal discrepancy tends to zero; its fixed small size is used only at the cofactor-matrix perturbation step.

The exact boundary increase is T, proving the scalar identity in (2). Finally, for the whole integer Euler product the logarithmic contributions of prime powers of order at least two change by o(1): they are dominated by a constant times q^(-1.8), and each fixed prime parameter converges. The first powers change by T+o(1). Exponentiating proves the full monoid identity in (2).

## 4. Implication and limitation

At the tunably small critical amplitude, for any sufficiently large **fixed** A,

    V_A(Y)-V_* = T_A(Y) + o(1),
    Z_A(Y) = Z exp(T_A(Y)+o(1)).

Thus a genuinely measured or estimated nonvanishing compensated pressure excess is exactly a nonvanishing real terminal tilt, which the companion R62 boundary manuscript turns into a natural-scale true-twin dyad at height Y^(1-o(1)). The terminal near-end window argument there works at this amplitude with the fixed factor exp(-A) in all endpoint estimates.

This calibrates the whole infinite compensated pressure and its full integer Euler counterpart, not only an actual finite partial pressure below the cutoff. Neither the fixed-temperature normal-order law nor the known moderate-deviation pressure corrections establish such a signal at this cutoff. In particular the existence of a true terminal-rich cutoff remains unresolved. The method requires a small fixed amplitude for the reference contraction and does not claim such an estimate for arbitrary large boundary changes, or as lambda tends to zero. The power contraction uses the external #029 input from R58--61; the new arithmetic ingredient is the actual fixed three-form upper sieve and the perturbed cofactor moment, together with the positive direct-error induction.
