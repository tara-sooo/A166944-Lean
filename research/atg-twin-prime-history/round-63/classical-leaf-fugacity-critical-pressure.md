# R63: a classical small-leaf-fugacity pressure and exact critical calibration without a residue matrix

This replaces the fixed exponential internal-visit weight in the small-amplitude critical calibration of R62 by a weight assigned to *every literal terminal leaf*. For sufficiently small fugacity the actual nonterminal reverse sum is directly contractive, so neither the external primitive-root theorem nor the Hughes transfer is needed for this estimator. It does not establish a positive critical pressure excess.

Let N(p) be the number of literal terminal leaves (including multiplicity) in the actual stopped tree of the prime p>3. Thus N(p)=1 on the actual terminal primes E, and

    N(p)=sum_(q|D(p)) v_q(D(p)) N(q)

on true nonterminal primes. Every nonterminal D(p) is composite, all children are strictly smaller, and N(p)>=2 in that case. Extend N completely additively to positive units modulo 6, with N(1)=0. For a fixed 0<c<1, put f_c(n)=c^(N(n)). It is completely multiplicative, f_c(p)<=c on all prime roots, and on nonterminal roots

    f_c(p)=f_c(D(p)).

This recursion is exact, with no local factor or signed charge.

## 1. A classical small harmonic cofactor norm

For any fixed c_0<1, the usual random-forbidden-primes upper sieve gives

    sum_(X<p<=2X, p>3) f_(c_0)(p) <<_(c_0) X/(log X)^(2-c_0),

up to the terminal contribution O(X/log^2 X). In fact the nonterminal weight is at most prod_(q|D(p),q<=z) c_0, and this is the probability that no dividing q is selected independently with probability 1-c_0 as forbidden on the second affine form. Average the dimension-at-most-two Selberg upper bound as in the elementary first stage of R59. At each odd prime >3 the p-form root is always forbidden and the D-form root is forbidden with probability 1-c_0; the two roots are distinct. The averaged local factor is 1-(2-c_0)/q. This proves convergence of sum f_(c_0)(p)/p. Repeat the same averaged sieve with selection probability 1-f_(c_0)(q), now using the actual recursion and the just-proved convergence; the Euler factor relative to the two-root sieve is bounded by the convergent sum f_(c_0)(q)/q. We obtain

    sum_(p in (X,2X]) f_(c_0)(p) << X/log^2 X.                 (1)

On the terminal roots use the elementary twin upper sieve directly, without imposing the recursion at terminals. These are only classical upper bounds; no lower prime distribution theorem is being inserted.

For fixed c<=c_0, f_c(p) <= (c/c_0) f_(c_0)(p) since every root has at least one terminal leaf. Consequently with g_c(p)=f_c(p)/p,

    V_c=sum_p g_c(p)=O(c),
    Z_c=sum_(gcd(n,6)=1) g_c(n)=prod_p(1-g_c(p))^(-1)=1+O(c).
                                                                    (2)

Here g_c denotes the completely multiplicative Dirichlet weight. Moreover the harmonic sum of (Omega(a)+1)g_c(a) over a>=5 is O(c). This follows directly from the geometric Euler law: under its normalized distribution the mean number of prime occurrences is sum_q g_c(q)/(1-g_c(q))=O(c), and the mass of a!=1 is O(c). All fixed Omega moments are uniformly bounded for small c.

Thus there is no need to appeal to the signed residue-matrix spectral theorem for these sufficiently small fugacities: the total mass of all nontrivial cofactors is itself small.

## 2. Moving compensation and boundary calibration

Let U=log Y, fix any real constant A, and let

    d=d_Y=[log U+loglog U-A]/U,    s=1-d.

It is positive and tends to zero for large Y. As in R61, let B_Y(p) be the sum of log t over actual terminal leaves whose pair's upper endpoint exceeds Y, with both endpoints of the pair treated together. Define

    g_Y(p)=f_c(p) exp(-d B_Y(p)) p^(-s)

and extend multiplicatively. The nonterminal recurrence now satisfies

    g_Y(p)=(D(p)/p)^s g_Y(D(p)),
    g_c(p)=(D(p)/p)   g_c(D(p)).

For high terminal p we have exactly g_Y(p)=c/p. For a low terminal p we have g_Y(p)=c p^(-1+d). Define the unweighted true terminal tilt

    T(Y)=sum_(t in E, larger endpoint of pair(t)<=Y) (t^d-1)/t.

The ordinary twin upper implies T(Y)<=C_A for all sufficiently large Y, by the same endpoint integral as in R62. It does not imply any positive lower for T(Y).

Construct the completely multiplicative reference b by

    b(p)=g_c(p) on nonterminals,
    b(t)=g_Y(t) on terminals.

Thus sum b(p)=V_c+c T(Y)=O_A(c), Z_b=1+O_A(c),
and

    sum_(a>=5,gcd(a,6)=1) b(a)(1+Omega(a)) = O_A(c).           (3)

Fix c sufficiently small depending on A and the fixed upper constants, so that a fixed multiple of the right side is less than 1/4. Such a choice is permitted before taking Y to infinity.

We copy the genuine three-form forcing calculation of R62 explicitly in this setting. The complete terminal perturbation has delta(t)=b(t)-g_c(t)=c(t^d-1)/t at low terminals and zero otherwise. Telescoping the products gives

    0<= b(D(p))-g_c(D(p))
          <= sum_(t|D(p),t in E) v_t(D(p)) delta(t) b(D(p)/t).

For a nonterminal parent p=a t+/-2, a>=5, the child t, its genuine partner t+/-2, and p are three distinct affine prime forms. The same classical upper sieve bounds their true dyad count, with R<t<=2R, by O(R/log^3 R*S(a)+R^(.6)), S(a)<<(1+loglog(3a))^C. Multiplication by delta(t) and summation to Y costs, for fixed a,

    O( S(a) c [ d + exp(d U)/(d U^3) ] ).

For the cofactor sum, the normalized b Euler law has bounded occurrence moments by (3), and

    sum_q b(q) (1+loglog(3q))^C
        <= sum_q g_c(q)(1+loglog(3q))^C + c T(Y)(1+log U)^C.

The first sum is finite by (1), and the second grows at most polynomially in log U. As in R62, the elementary inequality for log(log a) in terms of the number of factors and the largest logarithmic factor, followed by the geometric first and second moments, proves
sum_a b(a)(1+Omega(a))S(a) <<_c,A (1+log U)^C'. This pays even a very large true cofactor without any artificial bound on its size. Since exp(dU)/(dU^3)=O_A(1/U) and d=O(log U/U), the aggregate terminal forcing is o(1). The signed exponent distortion times g_c(D(p)) contributes O(d/p^2) per nonterminal p and therefore a total O(d). Consequently the complete residual

    R_Y(p)=|(D(p)/p)^s b(D(p))-g_c(p)|

has nonterminal l1 sum o(1). This forcing estimate uses the genuine terminal pair and genuine prime predecessor, not a Cramer substitution.

## 3. Direct global error contraction

Put e(q)=|g_Y(q)-b(q)|, zero on every terminal. For p nonterminal,

    e(p) <= R_Y(p)+(D(p)/p)^s |g_Y(D(p))-b(D(p))|.

Expand the product at b. A first-order marked child q contributes e(q) v_q(D(p)) b(D(p)/q). For each fixed q, drop primality of its possible parent and sum over a=D(p)/q>=5, with the at most two possible signs. Multiple occurrences cost v_q(a)+1<=Omega(a)+1. The ratio (D(p)/p)^s is bounded by an absolute constant. Therefore the entire nonterminal first-order term summed over actual parents is bounded by

    C sum_q e(q) * sum_(a>=5) b(a)(1+Omega(a))
          <= (1/4) sum_q e(q)

by (3). In particular this uses no modulus or large-label cutoff, and also controls repeated factors.

The higher marked terms in the product expansion have sum O((sum_q e(q))^2) whenever the child errors have small l1 norm. To see this at a given height, apply the elementary positive Euler second derivative bound to prod_q(1-b(q)-tau e(q))^-1 over child primes of smaller height. Each b(q)+e(q)<=max(g_Y(q),2b(q))<.5 for large Y; the Taylor remainder is bounded by a constant times the square of the sum of those errors on the small-error interval. D is injective, so restricting to true parent primes does not multiply that positive upper.

Let E_h be the nonterminal error summed over primes of height<=h. The preceding estimates give

    E_h <= eta_Y + (1/4) E_(h-1) + C E_(h-1)^2,   eta_Y->0.

Starting at E_0=0, induction gives E_h<=2 eta_Y for all h and all large Y (increase the harmless factor 2 if needed). All finite-height sums are well-defined by the Euler recursion from the summable tilted terminal boundary. Passing to all heights proves the entire nonterminal l1 convergence

    sum_(p notin E) |g_Y(p)-g_c(p)| = o(1).

The terminal difference is exactly c T(Y), so we have proved, entirely with classical inputs,

    V_c(Y) - V_c = c T(Y)+o(1),
    Z_c(Y) = Z_c exp(c T(Y)+o(1)).                             (4)

Both shifted sums are finite as a consequence of the induction. The second identity follows by taking Euler logarithms: prime powers of orders at least two have total discrepancy o(1) by pointwise convergence and the common dominating series sum q^(-1.8). There is no residue-matrix or spectral premise in this proof.

## 4. Exact scope and use

For every fixed critical offset A the fixed small c can be selected to make (4) valid. Thus the natural critical scale no longer needs a small unweighted terminal discrepancy or a primitive-root witness; the small parameter is a chosen leaf fugacity. By the moving log-window argument in R62, any independently established nonvanishing compensated pressure excess in (4) forces nonvanishing true T(Y) and a natural-scale true-twin lower in a near-end dyad. That excess is not proved here. In particular the independent normal-order, formal residue closure, and ordinary prime upper sieves do not manufacture it.

The modified estimator is different from the fixed internal-23 Laplace pressure of R59--62. The sum of literal terminal leaf counts is an actual completely additive observable and is not, by itself, an estimate for the number of terminal labels or twin pairs. This classical contraction improves the precision and external-dependency requirements for one exact readout; it is not a proof of twin-prime infinitude.

## 5. The zero-fugacity abscissa: a separate entirely elementary limit

This same observable has an exact abscissa threshold as c tends to zero, independently of the critical-window calibration.

Let alpha_E in [0,1] be the upper counting exponent of the actual terminal primes (use log(1+count)/log X, and either prefix or dyadic counts). Equivalently it is the infimum of nonnegative s for which the terminal sum sum_(t in E) t^(-s) converges, with the usual possibility of divergence at the boundary. For fixed c let alpha(c) be the corresponding convergence abscissa of sum_p c^N(p) p^(-s), restricted to nonnegative s. Since every terminal has N=1, alpha(c)>=alpha_E.

Conversely fix any s>alpha_E with s>0, and let Z_0(s)=sum_(t in E) t^(-s)<infinity. On the actual primes of height at most h write

    V_h=sum_(height(p)<=h) c^N(p) p^(-s).

Its boundary value is c Z_0(s), arbitrarily small with c. Every nonterminal p at height<=h has a composite D(p) with at least two prime occurrences, all of height<=h-1. Its actual Dirichlet weight is at most C_s times the product of the children's weights, since D(p)/p is uniformly bounded. D is injective. Therefore

    V_h <= c Z_0(s) + C_s * sum_(a in monoid of height<=h-1,
                                  Omega(a)>=2) prod_child weights.

If V_(h-1)<=epsilon, the final sum is O_s(V_(h-1)^2): expand the positive Euler product, remove the constant and all linear terms, and use the uniform bound on all individual weights <=epsilon. Equivalently sum all products with at least two labelled occurrences and use the exponential majorant. Choose epsilon small for this quadratic inequality and then c small so that the initial boundary is less than epsilon/2. By induction V_h stays bounded, and passage to all heights proves alpha(c)<=s. Consequently

    lim_(c downarrow 0) alpha(c) = alpha_E.                   (5)

These arguments need no distribution of primality at all beyond the actual strict descent and injectivity of D. They do not state that alpha(c)=alpha_E at an arbitrarily prescribed fixed fugacity.

There is a corresponding two-limit counting statement. For the true prime dyads let C_a(X)=#{p in (X,2X]: N(p)<=a log X}. The terminals give a lower exponent alpha_E for every fixed a>0, and from the just-proved convergence at any s>alpha_E with suitably small fixed c,

    C_a(X) <<_(c,s) X^(s+a log(1/c)).

Taking first the upper counting exponent in X, then a down to zero, then s down to alpha_E proves

    lim_(a downarrow 0) limsup_(X->infinity)
                log(1+C_a(X))/log X = alpha_E.              (6)

This is an elementary small-leaf-count threshold for the true genealogy, complementing the fixed internal-visit zero gate. The count in (6) is not known independently to have positive exponent, and the identity does not prove that alpha_E is positive or one. For a finite terminal set there is even a direct restriction: every nonterminal vertex has at least two children, so the number of internal vertices is at most N(p)-1. At each such vertex log p <= log D(p)+log(1+2/25) since D(p) is composite in the units and at least 25. Telescoping yields log p <= sum_literal_leaves log t + (N(p)-1)log(1+2/25). If the largest terminal is E_max, this forces N(p)>=log p/[log E_max+log(1+2/25)]. Thus small-leaf supply itself would force new terminal labels; no independent unbounded sequence with N(p)=o(log p) has been produced. The counting identity also covers infinite but power-sparse terminal palettes.
