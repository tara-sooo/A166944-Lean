# Critical positive moment of the common stable-content price, including small caps

Paper proof for Round 18. Keep the same physical dyad n in (B/2,B], n=5 (mod 6), and the stabilized integer matrix M(n) of Round 16. Write L=log B, let S be the genuine set of terminal twin endpoints, and set
```
y_q(n)=v_q(n(n+2))*log q    (q in S),
f(s)=s/2-log cosh(s/2)=log 2-log(1+exp(-s)),
D_B(n)=sum_{q in S} f(y_q(n)/L).
W_B(n)=exp(2 L D_B(n)).
```
The local prices being summed are exactly the deficits of the *same* two-site Smith tensor at the common temperature 1/L. The exponential moment is a positive observable on the same physical rows, not a new single-valuation price. Only finitely many factors of each integer appear. Denote the normalized counting mean on this progression and dyad by E_B; its denominator N_B is B/12+O(1).

## 1. Critical moment in a fixed finite palette (and sharp conditional dichotomy)

Suppose S is finite of size r. Then
```
E_B W_B
 ~ (2 sqrt(pi))^r L^(r/2) prod_{q in S} (1-1/q)/log q.        (1)
```
For the uncapped assertion, use the fixed-S-part theorem of Bugeaud--Evertse--Gyory, [Theorem 2.1(i)](https://irma.math.unistra.fr/~bugeaud/travaux/BuEvGy-AAdef.pdf), as in Round 16. The capped variants below avoid this theorem entirely.

First record the exact local exponent frequencies in the full progression:
```
p_q(0)=1-2/q,
p_q(e)=2(1-1/q) q^(-e),     e>=1.
```
Because q>3 and n,n+2 are coprime, if e>=1 then exactly one of n,n+2 has this exponent. The exponent-zero condition excludes their two distinct zero classes. An exact exponent tuple e=(e_q) over any fixed finite set of primes has count
```
N_B prod_q p_q(e_q) + O_r(1),                               (2)
```
uniformly in the exponents. To see this, expand each exponent-zero condition into 1 minus the two divisibility indicators; each positive exponent into the difference of the two nested prime-power conditions for each of the two possible orientations. Each resulting term is one compatible CRT progression (all moduli coprime to 6 and pairwise coprime across primes), and counts N_B divided by its modulus with error O(1). The number of terms is at most 4^r. This includes infeasible tuples, whose main term is canceled by the error when necessary. No probabilistic independence of the arithmetic pairs is assumed.

For e>=0 put y=e log q. The exact positive weight per coordinate is
```
exp(2 L f(y/L)) = exp(y)*cosh(y/(2L))^(-2L).
```
Therefore the full unrestricted product main sum of (2) after weighting is
```
prod_{q in S} [p_q(0)+2(1-1/q)
                      sum_{e>=1} cosh(e log q/(2L))^(-2L)].
```
For fixed q, after rescaling y by sqrt(L), the positive-index sum is asymptotic to
```
sqrt(L)/log q * integral_0^infinity exp(-z^2/4) dz
 = sqrt(pi L)/log q.
```
Indeed log cosh u=u^2/2+O(u^4) near zero, and log cosh u>=c min(u^2,u) for all u>=0 with an absolute c>0. The latter gives gaussian control through y<=L and exponentially decreasing tails for y>L; elementary Riemann sums then apply. Zero exponent terms are of lower order. This gives the constant in (1).

It remains to justify the CRT rounding in the *uncapped* physical sum. Each feasible tuple has O(L) choices per coordinate, and under finite S the cited theorem implies sum_q y_q=log([n(n+2)]_S)<=(1+o(1))L uniformly on sufficiently large dyads. Concavity and f(s)<s/2 for s>0 give
```
log W_B(n) <= 2 L r f((1+o(1))/r) <= (1-c_r)L
```
with c_r>0 fixed. The total normalized error in (2) over feasible tuples is O_r(L^r exp(-c_r L))=o(1). For the upper bound, enlarge the positive main sum over feasible tuples to all tuples. For the matching lower bound, restrict all y_q<=K sqrt(L) with K fixed: the product of all required q^(e_q+1) is exp(O_{S,K}(sqrt L)) much smaller than the interval length. Every such tuple is feasible by CRT, and its rounding contribution is negligible. Letting K tend to infinity supplies the full gaussian main term in (1).

If S is infinite, restrict the same actual D_B(n) to any fixed finite subset of true terminals. Its contributions are nonnegative, and the above small-exponent CRT lower argument does not require finite full S or the S-part theorem. For any fixed A choose a subset of size r>2A; this gives
```
E_B W_B / L^A -> infinity.
```
Thus the critical moment on one physical family has finite-r polynomial order L^(r/2), versus growth faster than every fixed power of L when S is infinite. This is an extraction/dichotomy, not an independently established infinite-side lower bound.

## 2. Capping: remove the S-part theorem and obtain a sharp transition

Let h_B>=0 be a deterministic cap level, and define the **same** positive observable truncated on each row:
```
W_B^cap(n) = min(W_B(n), exp(h_B)).
```
For a fixed finite S, the following statements need no S-part theorem. Assume throughout this section exp(h_B)<=B^(1-epsilon) for some fixed epsilon>0; this covers both h_B=(1-epsilon)L and h_B=L^a with 0<a<1. More generally it suffices that L^r exp(h_B)/B=o(1) for each fixed possible r. Each exponent tuple on the actual sample lies in a box of O_S(L^r) tuples, and (2) makes the total normalized capped rounding error O_S(L^r exp(h_B)/B)=o(1). Its main terms can be extended to the unrestricted nonnegative exponent lattice: terms outside the possible box have some y_q>L-O_S(1) and the uncapped gaussian/exponential product bound above makes their total negligible. Thus it is enough to compute the following deterministic lattice sum.

For a tuple with all e_q>=1 put c_q=2(1-1/q). Its transformed capped main term is exactly
```
(prod_q c_q) * min( G_L(y), exp(h_B-sum_q y_q)),
G_L(y)=prod_q cosh(y_q/(2L))^(-2L).
```
On a face e_q=0 replace the corresponding c_q by p_q(0), and omit that variable. This also describes all lower-dimensional terms.

### (a) Above the gaussian scale: h_B/sqrt(L) -> infinity

After rescaling y_q=sqrt(L) z_q, on any fixed compact z box the cap is eventually inactive. The same uniform integrable gaussian/exponential bound dominates the min. Therefore the exact main term (1) is unchanged:
```
E_B W_B^cap ~ (2 sqrt(pi))^r L^(r/2)
                    prod_{q in S}(1-1/q)/log q.
```
In particular a cap B^(1-epsilon) or exp(L^a) for 1/2<a<1 already gives the original critical constant with only CRT and elementary analysis.

### (b) At the gaussian scale: h_B/sqrt(L) -> c in (0,infinity)

On the positive z orthant the limiting capped integrand equals exp(-sum z_q^2/4) when sum z_q<c and is zero when sum z_q>c. The hyperplane boundary has measure zero. One can justify the Riemann limit by deleting a thin boundary tube inside a compact box, applying the uniform convergence off that tube, then using the same tail domination and shrinking the tube. Lower-dimensional zero-coordinate faces are negligible. Hence
```
E_B W_B^cap
 ~ 2^r L^(r/2) prod_{q in S}(1-1/q)/log q
      * integral_{z_q>=0, sum_q z_q<=c} exp(-sum_q z_q^2/4) dz.
                                                               (3)
```
For cap exp(sqrt L), c=1 exactly. The constant is positive and strictly smaller than the unrestricted gaussian constant.

### (c) Below the gaussian scale: h_B -> infinity, h_B=o(sqrt L)

Uniformly for sum y_q<=h_B, G_L(y)=1+o(1), and the cap is inactive there since W_B<=exp(sum y_q). The count of positive exponent tuples in this simplex is asymptotic to h_B^r/(r! prod_q log q), by elementary lattice volume comparison. Outside the simplex the transformed weight is bounded by exp(h_B-sum y_q). In a shell m<sum y_q-h_B<=m+1, the number of lattice tuples is O_S((h_B+m+1)^(r-1)): fix r-1 exponents, leaving a bounded number of choices for the last. The exponentially weighted tail is O_S(h_B^(r-1)). Faces with a zero exponent have lower dimension as well. Thus
```
E_B W_B^cap
 ~ (2^r/r!) h_B^r prod_{q in S}(1-1/q)/log q.                 (4)
```
For h_B=L^a, 0<a<1/2, this is order L^(ar). At a=1/2 formula (3) replaces the constant; at a>1/2 the exponent is r/2 and the full gaussian constant returns. This identifies the exact cap-scale transition, rather than only an upper bound.

In particular **any diverging** h_B=o(sqrt L), however slowly growing, yields the finite-r power h_B^r in (4). If instead h_B approaches a finite h>=0, the exact finite-S limit is the finite number
```
sum_{e_q>=0} (prod_q p_q(e_q)) min(exp(sum_q e_q log q), exp(h)).
```
This follows by bounded dominated convergence in the main lattice law; the cap h=0 gives constant 1. In the actual infinite-S case the bounded-cap limit also exists: approximate by a finite terminal subset and use the conventional upper twin sieve's convergent terminal reciprocal sum to bound the probability that an omitted terminal divides n or n+2. Thus a bounded cap does not furnish the unbounded power-growth criterion.

## 3. Infinite S under caps, and the exact remaining input

For an arbitrary fixed finite subset S_0 of true terminals, the entire capped observable is pointwise at least the capped observable using only S_0, because f>=0 and min is monotone. For that subset, (2) and the applicable capped asymptotics above are unconditional, even if the full terminal set is infinite. Consequently an infinite terminal set gives growth faster than every fixed power of L for h_B=L^a, any fixed 0<a<1 (also for B^(1-epsilon)); for a general diverging h_B=o(sqrt L) it gives growth faster than every fixed power of h_B. The whole argument at such caps avoids the S-part theorem, without a preregistered list of terminal primes. To be explicit, one sufficient lower-bound criterion is
```
for all A>0, limsup_B E_B W_B^cap / h_B^A = infinity
```
using any diverging h_B=o(sqrt L). Under finite twins (4) makes this impossible; under infinite twins the subset lower bounds imply the stronger limit statement. The exact exponent in the finite case is the number of actual terminal endpoints.

**Status.** The positive critical moment, the uncapped rounding via the fixed-S theorem, the capped exact constants and the sharp gaussian-scale transition are proved on the actual two-point Smith price. Capping can be arbitrarily slow-growing and removes the ineffective S-part input in the moment dichotomy. None of these evaluations is an independent lower bound above all finite exponents for the full true genealogy there.
