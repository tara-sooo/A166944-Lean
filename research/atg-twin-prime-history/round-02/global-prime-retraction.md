# Consequences of the all-prime twin quotient: smooth integer retraction and a quantitative arithmetic obstruction

This note is conditional on finitely many twin pairs, covers the **complete** prime set, and is independent of the all-fake Chen-cube subpopulation. It does not claim the twin-prime conjecture. At the suggestion of the lead, use primes p>3, e(p)=+1 on p≡1 mod6 and −1 on p≡5 mod6, and F(p)=p−2e(p). The map is the involution pairing the two neighbors of every six-lattice center. Write the complete multiplicative monoid of integers coprime to 6 as M. Its free group of prime exponents is quotient by the relations [p]−Σ_q v_q(F(p))[q]. On a twin pair identify its two basis elements; for every other p, F(p) is composite with factors q>3 and q≤(p+2)/5<p/2. Thus triangular elimination gives the actual free nonnegative terminal vectors Φ(p), and additivity extends Φ to M. The rank of the full quotient is exactly the number of twin pairs. This is the lead's all-prime quotient, not an independent rank lower bound.

## 1. Integer retractions on the full monoid, with logarithmic error

Assume all twin primes lie at most T. Expand a prime p into a rooted tree: a twin prime is a leaf; otherwise replace the node by all prime factors of F(p), with multiplicity. Strict descent proves finiteness. Every internal node has at least two children. Let b be the number of leaves and I the number of internal nodes. Then I≤b−1. Since F(q)≥25 at each internal node, |log(q/F(q))|≤c0=−log(1−2/25). Exact logarithm telescoping gives

    b(log5−c0) ≤ log p ≤ b(log T+c0),

so f(p)=sum Φ(p)=b is a positive integer comparable to log p. The same estimates extend completely additively to M.

For each real Y≥T, define ρ_Y(p) to be the product of the actual frontier primes obtained by stopping this tree at the **first** values q≤Y; extend it completely multiplicatively. Consequently ρ_Y is a positive integer Y-smooth retraction M→M, not merely a rational approximation. It fixes each prime ≤Y and each integer with that support. For every prime p>Y,

    ρ_Y(p)=ρ_Y(F(p))

holds because the first expansion of p is precisely F(p). For Z≥Y≥T we also have ρ_Y∘ρ_Z=ρ_Y, by substituting the actual frontier trees.

A dyadic band [R,2R) with R≥Y contains pairwise incomparable **occurrences** of internal vertices in each tree: every child is less than half its parent. Hence those occurrences root disjoint full terminal subtrees, each with at least log R/(log T+c0) leaves. The number of occurrences in this band is O_T(log p/log R). Moreover |log(q/F(q))|≤4/q at each such node. Telescoping only the truncated tree, then summing dyadically, gives

    |log(ρ_Y(p)/p)| ≤ C_T log p/(Y log Y),

with a constant independent of p,Y. Additivity and the triangle inequality give the same bound for every n∈M (including n=1). All claims concern actual expansions, not a random multiplicative model.

Write Ψ_Y(n) for the nonnegative exponent vector of ρ_Y(n) in the native basis of primes ≤Y, q>3. It is completely additive, and Ψ_Y(p)=Ψ_Y(F(p)) for every prime p>Y. The total number of frontier prime occurrences is ≤ the number of terminal leaves in the full expansion, hence ≤C_T log n. Thus on the complete interval n≤X the number of distinct vectors is at most

    binom(floor(C_T log X)+π(Y), π(Y)).

Put L=log X, Y=L(log L)^a with a fixed 0≤a<1. The prime number theorem and binomial bound give log(number of vectors)=o(L). By pigeonhole on all actual primes in [X,2X], some actual smooth image m has at least X^(1−o(1)) prime preimages in that interval. The whole fiber is contained in the relative band |log(n/m)|≤O_T((log L)^(-1-a)). Every such prime's actual paired neighbor has exactly the same smooth image (it is composite by the finite-twins hypothesis). This is a common multilinear-monomial address on the entire cohort, not separate re-selection at different primes.

Neither estimate alone contradicts prime density: the address count can be much greater than the reciprocal of the band width. A shared tensor using these addresses needs an independent local rank/price effect that resolves prime labels despite the multiplicative retraction. Flattening the single-column-per-address tensor, or multiplying every fiber by its smooth scalar, does not provide that missing effect.

## 2. Independent quantitative analytic target from the positive integral grading

Suppose the number of twin pairs is finite and f=Σ Φ as above. For some fixed 0<c<C<∞ we have c log p≤f(p)≤C log p. For any choice α∈[c,C], at every prime

    |f(p)−α log p|² ≥ dist(α log p, Z)².

Let η be the positive minimum, over θ∈R/Z and α∈[c,C], of ∫_1^2 dist(θ+α log t,Z)² dt. Continuity and compactness give the minimum; positivity follows because α log t is nonconstant on [1,2] for every α≥c. The prime number theorem and uniform equicontinuity in both parameters imply, uniformly for such α and for the actual phase θ=α log X mod1,

    [1/(π(2X)−π(X))] Σ_{X<p≤2X} |f(p)−α log p|² ≥ η/2

for all sufficiently large X. For clarity, uniform convergence here follows by a fixed fine partition of [1,2], the prime number theorem in each fixed proportional subinterval, and the uniform Lipschitz bound of the integrand. This proves a precise lattice obstruction to subconstant absolute variance, irrespective of any CRT or tensor model. Merely proving the relative normal order f(p)/log p→α in density would not contradict it.

The same argument with min(1, |f(p)−αlog p|²), which is still at least dist(αlog p,Z)², gives a lower bound ≫1/log X for the sum of these quantities weighted by 1/p on each dyadic prime interval. Summing the dyadic intervals proves

    Σ_{p>3} min(1, |f(p)−αlog p|²)/p = ∞.

Define the real completely additive g(n)=f(n)−αlog n on M and extend to all positive integers by setting f(2)=f(3)=0, e.g. by choosing their two arbitrary additive values. The necessary quadratic/truncated-large-value condition in the classical [Erdős–Wintner limiting distribution theorem, Additive arithmetical functions and statistical independence, 1939](https://www.renyi.hu/~p_erdos/1939-01.pdf) now rules out a proper limiting distribution of g on the integers. Changing two prime values cannot repair divergence. This claim concerns existence of a limiting distribution, not an unproved statement about all subsequential tightness. Thus a proof that the eligible-shift complete recurrence forces subconstant absolute L² fluctuations in primes, or a proper limiting distribution after subtracting a positive logarithm on integers, would independently contradict the finite-twin quotient. Neither follows from relative asymptotic slope or currently available shifted-prime first/second moment estimates given here.

A caution on the use of the quotient: the different recurrence F(p)=p−1 for odd primes has an actual rank-one terminal group rooted at 2, positive integer growth comparable to log p, and a related smooth-integer retraction. Thus those formal properties alone cannot yield an independent rank lower bound. One must use the actual eligible ±2 involution, no forced factor 2 or 3, and complete prime coverage. No such independent local ATG rank bound is claimed in this note.
