# The signed large-prime comparison on actual prime pairs: its leading discrepancy is not zero

This is an unconditional calculation on the actual set of all primes in one macro interval. It is not an assumption of Hardy–Littlewood for twin primes or for two parallel linear forms. It evaluates the nonzero-quotient part of the direct resultant/finite-place test. That part does **not** by itself contradict the contribution from the small prime places: the two principal terms match exactly.

Let P consist of the primes in [X,2X], m=|P|, L=log X, and fix A>0. Put K=L^A. Sum over unordered pairs of different primes in P, writing their positive difference as g. For an odd prime ell put
    c_ell(g)=1_{ell | g−2}+1_{ell | g+2}−2 1_{ell | g}.
Divisibility here includes 0. With the gap g=2 removed, define
    V_* = sum_{X/K<ell<=X+2} log ell · sum_{g>2} c_ell(g).
With g=2 included define V_all the same way. The sums over g count physical prime pairs, not just distinct numerical gap values. Then
    V_* = (C+o_A(1)) m^2,
    V_all = (C+o_A(1)) m^2 + t · sum_{X/K<ell<=X+2} log ell,
    C = sum_{p odd prime} p log p / (p−1)^3 > 0,
where t is the number of actual twin pairs in P. These statements hold for every fixed power A; for A=1 they concern ell of order m or larger. The second term coefficient is (1+o(1))X. The conclusion is not a positive lower bound on t.

## 1. Actual three-prime main term, uniform in the nonzero quotient

For g>2, each positive g, g+2, g−2 divisible by such an ell equals k ell with an even k>0 and k<=K+1. For a=0,2,−2 count p,p',ell prime with p,p' in [X,2X], ell>X/K, p'−p=k ell+a. For large X these pairs automatically have g>2. Weight all three primes by their logarithms for now. The circle method gives, uniformly for 1<=k<=K+1 and a in this fixed set, with arbitrary fixed N,
    S_a(k) · X^2/(2k) · (1−k/K)_+^2 + O_{A,N}(X^2/L^N).
Here S_a(k) is the usual product of local densities computed below. This is the three-variable equation with a varying third prime: the assertion does not include k=0.

Here are the details needed for the polylogarithmically increasing k. Integrate the squared modulus of the prime exponential sum over [X,2X] against the prime sum over X/K<ell<=(X+2)/k at frequency k alpha, with the phase for a. One may use von Mangoldt weights; replacing prime powers by actual primes costs O(X^{3/2} L^{O(1)}) per k by fixing the prime power and then one other variable. Take major arcs of widths L^B/X around reduced fractions of denominators <= 2L^{A+C_0}, with C_0,B sufficiently large in terms of A,N. If alpha is on the complement, Dirichlet approximation to k alpha with denominator q<=X/L^B gives q>L^{C_0}: otherwise alpha is in one of the stated arcs, since reduction of the fraction with initial denominator kq only decreases its denominator. The usual [Vinogradov–Vaughan prime exponential-sum estimate, Montgomery–Vaughan, vol. II, Thm. 17.1](https://personal.science.psu.edu/rcv4/Vol2/Vol2.pdf) bounds either partial sum up to t<=2X by
    O((X/sqrt(q)+X^{4/5}+sqrt(Xq)) L^{O(1)}).
The bound gives an arbitrary log-power saving. The integral of the squared remaining prime sum is O(X L) by orthogonality. The two endpoint cases with empty ell interval are discarded.

On the major arcs, Siegel–Walfisz and partial summation replace each prime sum by its interval integral times mu(q)/phi(q) (for the third sum use q/gcd(q,k)). Partial summation with k in the phase costs only a power of L. Arcs are disjoint, all moduli are fixed powers of L, and summing these errors still saves any fixed power of L. Integrating the resulting main terms to infinite frequency gives the area where p and p+k ell+a lie in [X,2X] and ell>X/K. It differs from the displayed X^2/(2k)(1−k/K)_+^2 by O(X+1). The integral tail outside |beta|<=L^B/X costs O(X^2/(k L^{2B})) by the ordinary interval Fourier bound. The singular-series terms are
    mu(q)^2 c_q(a) mu(q/gcd(q,k)) / [phi(q)^2 phi(q/gcd(q,k))],
where c_q is the Ramanujan sum. The absolute tail q>D saves D^{-1/2} L^{o(1)} for k<=2L^A: after Rankin weighting by q^{1/2}, the factors at primes not dividing 2k are 1+O(p^{-3/2}); those at primes dividing 2k are at most 1+O(p^{-1/2}). Their product is at most exp(O(sqrt(log(2k)))) by summing the largest possible terms, hence L^{o(1)}. This proves the stated uniformity with suitable arc exponents.

## 2. Why a nonzero signed constant survives

For even k, the prime 2 contributes 2 in all three singular series. At an odd prime p the local factors are
     
| | p divides k | p does not divide k |
|---|---:|---:|
| a=0 | p/(p−1) | 1−1/(p−1)^2 |
| a=2 or −2 | 1−1/(p−1)^2 | 1+1/(p−1)^3 |

For example these follow by counting the pairs (p',ell) modulo the local prime for which all three forms are units, or from the preceding Ramanujan sum. Write S_j(2h)=2 C_j product_{p|h, p odd}(1+g_j(p)) for j=0,2. Here C_j is the product of the last column and
    g_0(p)=1/(p−2),     g_2(p)=−p/((p−1)^3+1).
For each j, C_j product_p (1+g_j(p)/p)=1. For the multiplicative squarefree extension of g_j to odd integers, sum_{d odd} |g_j(d)|(1+log d)/d is finite. Divisor expansion and the harmonic sum therefore give
    sum_{h<=U} S_j(2h)/(2h)
    = log U + EulerGamma − sum_{p odd} g_j(p) log p/(p+g_j(p)) + o(1).
For the floor and constant errors, first truncate in d and then use the displayed log-weighted absolute convergence. Subtract j=0 from j=2: both divergent harmonic terms cancel. The remainder is C, since g_0/(p+g_0)=1/(p−1)^2 and g_2/(p+g_2)=−1/(p−1)^3. The smoothed cutoff (1−k/K)_+^2 has the same limit for this convergent difference by partial summation.

Finally remove the log weights of the two macro primes, retaining log ell. Both log p and log p' are L+O(1). The total of the three **unsigned** main terms up to K is O((X/L)^2 log(2K)) after division by L^2, by the absolutely converging divisor expansion above. Hence replacing the two logs costs o(m^2), even though the signed difference is much smaller than the unsigned totals. Summing the uniform errors in §1 costs o(m^2). The two signs of a yield precisely sum_{k even}(S_2(k)−S_0(k))/k times the smoothed cutoff. This proves the theorem.

## 3. Small places and the part still missing

For Q=p^j let N_b be the number of primes of P reducing to b mod Q, and E_Q=(1/2) sum_b (N_b−N_{b+2})^2. The signed contribution of *all* pairs, including the gap 2 if present, to the Q-layer is exactly m 1_{Q does not divide 2}−E_Q. This follows by expanding the square and removing the common diagonal. A true gap 2 has layer contribution 1+1_{Q|4}−2 1_{Q|2}; it may be removed without assumptions about t.

For any fixed B_0>0, simultaneously for Q<=L^{B_0}, the prime number theorem in progressions (Siegel–Walfisz) gives the common main m/phi(Q) on all unit classes, zero on nonunits, with O_{B_0}(X exp(−c sqrt L)) additive error per class. For odd p, exactly 2p^{j−1} residues switch unit status after adding 2. Hence E_{p^j}/m^2 has main 1/[p^{j−1}(p−1)^2]. For p=2 its main is zero, since adding two preserves the odd residues. The total errors over these polylogarithmically many layers and residues are o(m^2). The diagonal corrections of size O(m) per weighted layer are also negligible. Summing log p times the small-place signed layers and dividing by m^2 therefore tends to −C, the negative of **exactly the same constant** as in the large-place computation.

This also settles the principal-term bookkeeping across intermediate places without extrapolating a three-prime conjecture. For g>2 the sum of all weighted layers equals log(1−4/g^2). The sum of these logs over prime pairs is between −m log 2 and 0: per fixed left prime any even gap 2j, j>=2, occurs at most once and the infinite product of (1−1/j^2) is 1/2. Thus after simultaneously removing small prime-power layers Q<=L^{B_0} and the large prime bases ell>X/L^A, the **signed sum on non-twin pairs** in all remaining layers is o(m^2). Absolute values need not be small. The calculation explains why expecting the signed large-prime covariance itself to be o(m^2) is false. An ATG-derived strict positive excess of V_all/m^2 above C along a subsequence would give twins of order X/log^2 X there. No such excess has been proved here: the zero quotient is not covered by the ternary circle method, and replacing it by the k>0 main terms would beg the question.

## 4. A twin-free set of genuine primes with the same leading comparison

This is a direct control on how much arithmetic information the principal term contains, not an alleged counterexample to the conjecture. Let P^0 be the **actual primes** p>=7 for which neither p−2 nor p+2 is prime. This infinite subset has no twin pairs at all. The usual two-form upper-bound sieve gives at most O(X/L^2) deleted primes in [X,2X], so |P^0 in [X,2X]|/m tends to 1. For every fixed modulus, its limiting residue distribution on units is exactly the same as that of all primes.

More sharply, the nonzero-quotient covariance V_* for this twin-free subset has **the same limit C even at the polylogarithmically growing quotient cutoff above**. A removed incident pair at a fixed even quotient k and late prime ell forces three distinct prime linear forms in a single variable: p,p+epsilon 2,p+k ell+a; if it is the other member of the pair that was removed, start at that member and reverse the shift. Distinctness follows from g>2, and all forms have leading coefficient 1. For each fixed ell, the three-form upper-bound sieve on an interval of length O(X) gives O(X (loglog X)^{O(1)}/L^3) such p, uniformly in these shifts. Indeed outside the prime divisors of the product of pairwise differences, exactly three residue classes are forbidden; at the exceptional primes the singular factor is bounded by the product of 1+O(1/r) over r dividing a nonzero integer of size O(X^3), hence by (loglog X)^{O(1)}. Local inadmissibility can only reduce the count. This is an upper bound; no prime-pair lower estimate has been assumed. By the prime number theorem (or Chebyshev's bound) the sum of log ell for ell<=(X+2)/k is O(X/k). Summing k<=K+1, both signs, and both ends shows that deleting every twin endpoint changes the *absolute sum of the changed nonzero-quotient terms* by at most
    O_A(X^2 (loglog X)^{O(1)}/L^3)=o(m^2).
The full large-prime variance V_all for P^0 therefore has limit C |P^0|^2 after scaling, and its twin term is identically zero. By contrast a genuine twin pair in the complete P contributes on **every** large prime place through the same zero difference. Thus ignoring the physical common diagonal cannot be justified by knowing the three-prime distribution or the full leading nonzero-quotient covariance: those are already shared, on the actual integers, by this quantitatively near-full twin-free prime subset.

## Addendum: the actual size of the archimedean residual

Let \(A(P)=-\sum_{p'<p,\ p-p'>2}\log(1-4/(p-p')^2)\) on the full prime set, or \(P^0\) obtained by deleting every twin endpoint. Then \(X/L^3\ll A(P),A(P^0)\ll X/L^2\), and deleting those endpoints changes \(A\) by \(O(X/L^3)\). Indeed, the second-successor gaps in either sorted set have total length at most \(2X\) and are \(>2\). Both sets have size \(\asymp X/L\), by PNT and the usual upper sieve for twins. Jensen applied to \(g^{-2}\) gives the lower bound. For the upper bound, the number of pairs of each positive even gap \(g\ge4\) is bounded by the dimension-two Selberg sieve by \(O(X L^{-2}\prod_{p\mid g,\ p>2}(1+C/p))\); one can sieve in the full length-\(X\) starting interval, independently of the gap endpoints. The summand is \(O(g^{-2})\), and the series converges even with the singular factor. Pairs lost on deleting a twin endpoint require the three distinct actual prime forms \(n,n\pm2,n+g\) (or their translates with the other endpoint as origin). The analogous three-dimensional upper bound has factor at most \(O((\log\log(10+g))^C)\) from primes of \(2g(g\pm2)\). Summing the same weights proves the difference bound. These estimates for \(g\ne2\) do not require the existence of even one twin in the interval.

