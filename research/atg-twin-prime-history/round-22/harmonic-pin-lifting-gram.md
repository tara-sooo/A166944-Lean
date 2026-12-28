# Lifting genuine boundary profiles into macroscopic marked prime cohorts

Paper conditional on the Round-22 mean-square convergence of the actual boundary measures (and the stated Dirichlet GRH source already used in this research). This is a genuine non-typical-source Gram lower, not a lower on the number of new terminal pairs.

Let K(p,q)=v_q(D(p)) log q/log D(p) be the true size-biased child kernel, with the stopped true-terminal boundary. Pair-valued boundary functions may be used by assigning the same terminal value on each twin pair. Write h_j(p) for the actual first-terminal hitting probability at any of a fixed finite list of such pairs (or endpoints for the stopped-boundary version); lambda_j is its limiting mass from ordinary prime dyads. The new analytic input is that for each fixed coordinate j there is b>0 with
```
E_{q prime in (Y,2Y]} |h_j(q)-lambda_j|^2 <<_j (log Y)^(-b).    (1)
```
The logarithmically weighted or ordinary prime average versions are equivalent on a fixed dyad up to constant factors. We do not independently prove (1) here. In particular this note is conditional on the Round-22 second-moment comparison.

## 1. One fixed macroscopic mark

Fix any actual prime t>3, **not necessarily a terminal**, and fix 0<s<1/2. For B large put L=log B, A=t^floor(sL/log t). Use all actual lower-sign primes in the marked cohort
```
C_t(B)={B<p<=2B : p prime, p=5 (6), A|(p+2)}.
```
This is a fixed unit progression modulo 6A. The Dirichlet GRH prime progression estimate gives
```
|C_t(B)| ~ B/(2 phi(A) L)   asy_t B/(A L),                  (2)
```
since A= B^s up to a fixed t-factor, and the square-root times polylogarithmic error is relatively negligible for s<1/2. This uses the published Dedekind/Dirichlet GRH input previously audited; it is not an unconditional large-progression assertion.

For all these p, D(p)=p+2=A u. Because A grows, p+2 is composite; harmonicity and complete additivity of valuations give the *exact* relation
```
h_j(p) = (log A/log D(p))*h_j(t)
            + sum_{q^k||u} k log q/log D(p) * h_j(q).
```
The new claim is the following conditional mean-square limit on this rare but true source:
```
E_{p in C_t(B)}
  |h_j(p) - [s h_j(t)+(1-s)lambda_j]|^2 -> 0.              (3)
```
The same fixed t, s, and physical rows work simultaneously for any fixed finite coordinate list. In particular a terminal pair mark pins a fraction s of the true harmonic mass directly to that pair, and the remainder almost surely mixes in the mean-square sense of (3).

## 2. Conditional residual estimate without re-sampling the prime children

Subtract the displayed target using log A/log D(p)=s+O_t(1/L). For the residual weighted cofactor sum use Cauchy--Schwarz:
```
|sum_{q^k||u} k log q/log D(p) * (h_j(q)-lambda_j)|^2
 <= sum_{q^k||u} k log q/log D(p) * |h_j(q)-lambda_j|^2.
```
Here the sum of the nonnegative weights is <=1. Bound the expectation of the last sum by three disjoint ranges. Fix 0<delta<(1-s)/4, smaller if needed. Constants depending on delta will be harmless, since B tends to infinity before delta tends to zero.

**Small q <= B^delta.** A prime-power event q^k|u is exactly A q^k|(p+2), including q=t. For q^k<=B^((1-s)/2), Brun--Titchmarsh in the fixed unit class modulo 6Aq^k gives count O_s(B/(A q^k L)). Indeed phi(Aq^k) is bounded below by a fixed positive multiple of Aq^k, uniformly also when q=t, and log(B/(6Aq^k)) is a fixed positive multiple of L. Dividing by (2) gives probability O_{s,t}(q^-k). Summing the log q weights and dividing by L costs O_s,t(delta)+o(1), by the conventional Mertens sum sum_{q<=B^delta} log q/(q-1)=O(delta L).

For the remaining larger powers of these small q, use the raw progression count O(B/(Aq^k)+1). Relative to (2) this is O_t(L/q^k+ A L/B). Since q^k>B^((1-s)/2), after the log q/L weight the first part sums to O(L B^{delta-(1-s)/2}); the second sums to O(A L B^delta/B), using that log q times the possible number of exponents is O(L). Both tend to zero by the choice of delta. Thus the entire small-q weighted mass (even bounding the squared deviations by one) is O_s,t(delta)+o(1).

**Middle B^delta < q <= B^(1-s-delta).** Here the valuation k in u is bounded by O_delta(1), and q is different from t for large B. Count p using only divisibility by Aq; Brun--Titchmarsh gives conditional probability O_{s,t,delta}(1/q) since log(B/(6Aq)) >= (delta/2)L for large B. Therefore the conditional mean-square bound contributed by these q is at most
```
O_{s,t,delta}( (1/L) sum_{q in middle} (log q/q)
                                      |h_j(q)-lambda_j|^2 ).
```
On each q-dyad (Y,2Y] the weighted inner sum is O((log Y)^(-b)) by (1) and the PNT. There are O(L) dyads and log Y >=delta L-O(1), so this middle contribution is O_{s,t,delta}(L^-b)=o(1).

**Near-edge q > B^(1-s-delta).** Since u<=C_t B^(1-s) and delta is small, such a prime occurs at most once and u=a q with a<=C_t B^delta. For each fixed a count the two genuine prime forms q and A a q-2 in the interval of q of length comparable to B/(A a). The ordinary uniform two-root Selberg upper sieve gives
```
<<_s,t B/(A a L^2) * F(a),       F(a)=prod_{ell|a}(1+C/ell).
```
Here the interval logarithm is comparable to L, the exceptional factors are only at divisors of 2Aa, and the support of A is the one fixed prime t, so its contribution to the sieve factor is bounded uniformly in the growing exponent. We do not use a lower bound on this two-prime pattern. The usual expansion F(a)=sum_{d|a}mu(d)^2 C^omega(d)/d gives sum_{a<=Y} F(a)/a=O(log(2Y)), since the remaining d-series with denominator d^2 converges. Summing over a<=C_t B^delta and dividing by (2) shows that the proportion of roots with any such near-edge child is O_s,t(delta)+O(1/L). Their total mass weight is at most one. This pays the full near-edge range including the case a=1, with no need for an individual prime-pair asymptotic.

Combining the three ranges gives limsup of the conditional mean-square error at most C_{s,t} delta. Finally take delta to zero. This proves (3) on the same genuine prime rows. No assumption about finite terminal cardinality was used.

## 3. Independent Gram lower on a real non-typical source

Take any fixed m **already known** distinct terminal pairs, choose one actual prime t_i from each, and use the respective marked cohorts C_i(B) with the same s. Use the harmonic hitting probabilities of these m pairs as the coordinates of a vector h(p) in R^m. Then h(t_i)=e_i, the standard ith basis vector. All estimates above apply to this fixed finite vector.

The source sigma_B is the equally weighted mixture of the uniform laws on the m actual cohorts. If distinct physical rows are preferred, they can be made disjoint first: for i!=j the overlap requires p+2 divisible by A_i A_j, and Brun--Titchmarsh gives relative overlap O_{s,t_i,t_j}(A_j^-1)=o(1) in C_i, since 2s<1. Removing them and thinning cohorts to the same count leaves the limits unchanged. The source is still an actual prime population, albeit a rare and deliberately marked one.

By (3) the i-th cohort vector tends in mean square to
```
v_i = s e_i +(1-s) lambda_S.
```
Consequently the centered Gram/covariance of these true boundary functions on this source has the explicit limit
```
Cov_sigmaB(h) -> (s^2/m) (I_m - 11^T/m).
```
It has m-1 nonzero limiting eigenvalues exactly s^2/m, independent of lambda. The uncentered limiting Gram is V^T V/m with rows V=s I_m+(1-s)1 lambda_S^T, an invertible matrix (its rank-one update determinant is positive). Thus all m boundary functions have a fixed positive Gram lower on this marked source; this is genuinely different from the nearly rank-one ordinary dyad in (1).

For a finite list of arbitrary fixed actual prime marks t_i, whether terminal or nonterminal, the same computation gives
```
Cov_sigmaB(h) -> s^2 Cov_{uniform i}(h(t_i)).
```
That is an exact affine lifting of already present boundary modes from any designated finite prime marks to high primes. It supplies no new affine dimension by itself.

## 4. Quantifiers and the remaining positive input

Each cohort in (2) has relative mass asy B^-s in the ordinary prime population. A bounded nonzero deviation on that cohort costs only O(B^-s) in the ordinary mean square, far below the polylogarithmic error in (1). Thus the marked Gram lower is compatible with the concentration of ordinary prime profiles and requires genuinely different source normalization; ordinary mean-square convergence alone cannot give (3).

The construction uses known terminal pairs only in §3, and all m such eigenmodes would already exist under a finite terminal hypothesis with at least m pairs. More generally (3) is precisely an affine transport of the boundary profiles of the specified marks, not a source of new harmonic coordinates. It cannot independently provide arbitrarily many linearly independent bounded harmonic functions in a conjecturally finite boundary. To exploit the existing cumulative residual criterion one still needs bounded functions with new independent modes on the marked source and genuinely small cumulative errors up to actual terminal passage, not merely the known h_j themselves. The Gram here is a real positive matrix of actual harmonic values; no unproved identification with a finite-place ATG price or a height-free encoded tensor is made.

**Status.** Conditional on (1) and the declared prime-progression GRH source, the macroscopic pin-lifting law (3) and the non-typical-source Gram eigenvalues are proved. The proof uses only a true child decomposition, ordinary upper sieves, and the actual mean-square input, including the previously problematic near-edge q range. No new terminal pair is inferred.
