# R86: quantitative harmonic and antiphase transport on the actual prime-history chain

This proves a uniform ordinary-prime mean law, its opposite-sign Volterra stability, and genuine terminal-orientation balance without Cesaro averaging. The proof uses the externally stated Hughes comparison, not the full special parity carrier and not a new twin-prime lower. The main proof below is shorter than the marked-divisor argument: a fixed smooth Fourier readout of a bounded normalized additive function is enough.

## 1. Actual chain and the uniform additive entrance law

The state space is the true primes p>3. Write e(p)=+1 if p=1 mod 6 and e(p)=-1 if p=-1 mod 6, and D(p)=p-2e(p). This is coprime to 6 and exceeds 1. Define the Markov operator on functions by

    (Pf)(p) = sum_{q|D(p)} [v_q(D(p)) log q/log D(p)] f(q).

At a genuine terminal (a member of a twin pair) this is just the deterministic swap with the other member of its pair. Otherwise D(p) is composite, and every child is a prime at least 5 and at most (p+2)/5<=0.28p. The nonterminal chain therefore reaches some true terminal pair in at most C log p steps on EVERY path. This is actual prime factor descent, with no assertion about the number of pairs.

Let f be any real function on these primes with |f|<=1. Extend its values to 2,3 by zero and let

    F(n)=sum_q v_q(n) log q f(q),      mu(u)=sum_{5<=q<=exp(u)} f(q) log q/q.

For each fixed 0<c<1/2, uniformly over all these f (which may vary with the dyad in the one-step law), we prove

    (1/x) sum_{x<p<=2x, p>3} log p (Pf)(p)
          = mu(L)/L + O_c(L^-c),    L=log x.                         (1)

The source is the ordinary true prime slab, with one logarithmic weight. In particular this is a dual uniformity statement, not merely convergence for a prescribed fixed test f.

We use Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1, Theorem 3, primary source https://arxiv.org/html/2612.15815v1#S1, lines 63--67 (also lines 40--43 explicitly permit x-dependent multiplicative functions). The theorem compares a log-weighted ordinary prime sum of a multiplicative unit-disc-valued function at a fixed affine form to the Cramer sum with Lambda_w(n), with error O(x L^-1/2+eta) uniform in that function. The cutoff range includes w=L^A for a sufficiently large fixed absolute A. We use it as a published external comparison, with the preprint's own formal-verification scope as reported in its status paragraph, not as an independent Lean replay here. No Dirichlet GRH is used.

The normalized additive function F(n)/L is bounded by log(n)/L in absolute value on every relevant positive integer. Choose once a smooth periodic real function G, equal to the identity on [-2,2], with period 8, for example a smooth cutoff of the identity inside [-4,4] periodically extended. Its Fourier expansion has absolutely summable coefficients, by two integrations by parts. For each integer frequency j,

    exp(2 pi i j F(n)/(8L))

is a completely multiplicative unit-circle-valued function. On the slab x<n<=2x including either fixed shift by 2, the Fourier sum is EXACTLY F(n)/L, not an approximate derivative.

The eligible-neighbor sign can be retained by splitting e=+1,-1. For that sign, the condition n=e mod 6 is equivalent to n-2e=-e mod 6. Its indicator is a fixed linear combination of the Dirichlet characters modulo 6 of the shifted argument. Multiplying each frequency function by such a character preserves multiplicativity and the unit-disc bound, including nonunit zeros. The total absolute coefficient mass for the fixed Fourier series and the two fixed character expansions is bounded independently of x and f. Apply Theorem 3 to the fixed shifts -2e (taking differences of the endpoint sums, with the same allowed w on both). Since absolutely convergent Fourier sums may be interchanged with the finite arithmetic sums, we obtain

    sum_{x<p<=2x} log p F(D(p))/L
     = sum_{x<n<=2x, (n,6)=1} Lambda_w(n) F(D(n))/L
                         + O_c(x L^-c),                             (2)

where e(n) and D(n) on units are as above. The model already vanishes outside the units. The exponent c can be any fixed c<1/2 after choosing eta<1/2-c in the original theorem. This avoids differentiating its uniform error, avoids growing dimension, and requires neither a comparison of two adjacent genuine primes nor an additional marked residual estimate.

## 2. Evaluation of the same Cramer model, including the near edge

Choose the fixed cutoff w=L^A with A large enough for (2). Then Lambda_w(n)<=C log w=O(H), H=log L. By the exact prime-power expansion of F and the fact that D(n) is coprime to 6, define the cutoff Q0=x exp(-sqrt L). For 5<=q<=Q0 prime, and fixed e, the condition

    n=e mod 6, n=2e mod q

leaves a progression of interval length comparable to x/q>=exp(sqrt L). It is unit modulo q. On this progression the low-prime model factor at q is forced to be q/(q-1) if q<=w and otherwise absent. All other local factors outside 2,3,q are canceled by the normalizing numerator in Lambda_w. Explicitly,

    sum_{x<n<=2x, n=e mod6, q|D(n)} Lambda_w(n)
       = x/(2q) * (q/(q-1))^{1_{q<=w}}
                                  + O_wparam((x/q)L^-B)             (3)

for any fixed B, uniformly in q in this range. Here and below constants involving the cutoff depend only on the fixed exponent A, not its moving value w. To check (3), use consecutive even/odd Bonferroni truncations of degree ~H^2 on the primes <=w other than 2,3,q. Their harmonic sum is O(H), and the expected gap is smaller than every fixed inverse log power. Their divisors are <= w^O(H^2)=exp(O(H^3)); summing each integer-progression rounding error costs at most exp(O(H^3)), negligible relative to x/q even after the O(H) model normalization. This is true uniform relative evaluation at the near-edge cutoff, not an AP assertion about genuine primes at that height. The local factor 1/2 reflects the prescribed sign modulo 6 after multiplying by 6/phi(6)=3.

Repeated occurrences q^j with j>=2 contribute O(H/L) to the normalized model mean: count progression rows by O(x/q^j+1) and use

    sum_{q, j>=2} log q/q^j < infinity,
    sum_{q^j<=3x, j>=2} log q = O(sqrt(x) L).

The second bound follows because q<=sqrt(3x), and for each q the sum over eligible exponents is at most log(3x). No independent model for repeated valuations is being assumed.

For the remaining q>Q0 up to 2x+2, the same crude progression count, Mertens/Chebyshev and Lambda_w<=O(H) give

    (H/(xL)) sum_{Q0<q<=2x+2} log q (x/q+1)
          << H/sqrt L + H/L.                                      (4)

In fact sum log q/q over that range is O(sqrt L), while sum log q is O(x). The extra H in (4) is harmless for every fixed c<1/2. There is no assertion for an individual near-full prime label. Finally the local correction q/(q-1) in (3) changes the normalized total by at most (1/L) sum log q/[q(q-1)]=O(1/L). Replacing the Q0 cutoff in the main harmonic sum by x similarly costs O(1/sqrt L).

Divide the model sum by x; (3)--(4) prove

    (1/x) sum_{x<n<=2x, (n,6)=1} Lambda_w(n) F(D(n))/L
               = mu(L)/L+O_c(L^-c).

On a true-prime slab, |F(D(p))|<=log D(p) and log D(p)=L+O(1). Thus replacing F(D(p))/L by (Pf)(p)=F(D(p))/log D(p) changes the normalized left side of (2) by O(1/L), by the ordinary weighted prime count. This proves (1).

An alternate proof of the same exponent, useful for comparison with R21, is to use its first-mark partition of Hughes Theorem 12/Lemma 14, verified in the primary source lines 140--148, 196--214 (R21 RARE_PRIME_TAG_TRANSFER.md, GitHub blob 3d7e73ce16206d36a26447dc5a90d7a657cc0030). Fix a small d<1/2, use BV for q<=x^d, and for x^d<q<=Q0 take the tag f(q)log q/L. It is invariant on removing all designated band marks and bounded on each cofactor. The marker parameters may be chosen with upper exponent vartheta<1/2, lower exponent kappa<min(vartheta,(1-2vartheta)/3), fixed band ratio m large, so Delta=(vartheta-kappa)log m/log(8m) is strictly above c (choose these parameters before the comparison constants). The free cofactor length is always >=exp(sqrt L), longer than any fixed power of the marker prime upper endpoint exp(L^vartheta). The R21 per-q omitted-band upper bound for the true prime log-weighted count is O((x/q)(L/log(x/q)) L^-Delta+o(1)); for the model it is O((x/q)L^-Delta+o(1)), with the normalizing low cutoff canceled. Unlike a relative rare tag theorem, here we need only the integrated error, and

    sum_{x^d<q<=Q0} log q/[q log(x/q)] << H.

Indeed divide log(x/q) into dyadic bands from sqrt L to (1-d)L, and use sum log q/q=log q cutoff+O(1) in each. Thus the omitted-band log factors and the O(H^K0) mark-partition count are L^o(1), still absorbed by Delta>c. The marker-square defect is exponentially small from sum_{ell>=exp(L^kappa)} ell^-2 and the uniform BT margin. The marked-transfer error can be made arbitrarily log small by Theorem 12. The actual high q>Q0 tail can alternatively be bounded by the ordinary two-linear-form upper sieve for p=aq+2e and q both prime: q~x/a, a<=3 exp(sqrt L), singular-factor-weighted sum over a bounded by O(log(3 exp(sqrt L))), giving the normalized O(L^-1/2). The latter two-prime UPPER is not a lower or a transfer of the near-full atom. This alternate route requires additional standard sieve steps; the fixed-Fourier proof of (1) needs none of these actual high-edge comparisons.

## 3. Quantitative harmonic/antiphase stability

Suppose now a fixed global bounded f obeys Pf=s f, s in {+1,-1}. These eigen-equations are exact on ALL true prime states, including the deterministic terminal swaps. From (1),

    (1/x) sum_{x<p<=2x} log p f(p)=s mu(L)/L+O_c(L^-c).             (5)

Let A(x)=sum_{5<=p<=x} f(p)log p. Summing (5) over dyads gives, uniformly in f,

    A(x)=s x mu(log x)/log x+O_c(x (log x)^-c).                    (6)

Here the small dyads below sqrt(x) contribute negligibly by Chebyshev; on the others the error is summable geometrically. The shift from log(x/2^j) to log x in mu(u)/u costs O((j+1)/L) because |f|<=1 and sum_{p<=y} log p/p=log y+O(1). The geometric dyad lengths sum to x up to O(sqrt x). Thus the error in (6) is independent of the particular eigenfunction.

Partial summation of mu(u) from (6) gives

    mu(u)=s J(u)+O_c(u^(1-c)),       J(u)=integral_{u0}^u mu(v)/v dv,   (7)

taking fixed u0>1. The boundary term A(exp u)/exp u is bounded, and the integrated error is O(u^(1-c)); all initial constants are uniform for |f|<=1.

For s=-1, the adjusted integral satisfies (u J(u))'=J(u)+mu(u). Integrating (7) yields J(u)=O_c(u^(1-c)), hence

    mu(u)/u=O_c(u^-c),      A(x)/x=O_c((log x)^-c),                    (8)

uniformly over all bounded antiphase eigenfunctions. The sign matters: this is cancellation forced by the actual neighbor-chain harmonic equation plus the proved prime entrance comparison, not a statement about arbitrary signs on primes.

For s=+1, (J(u)/u)'=(mu(u)-J(u))/u^2=O_c(u^(-1-c)), integrable to infinity. It follows that a constant C_f exists with

    mu(u)/u=C_f+O_c(u^-c),     A(x)/x=C_f+O_c((log x)^-c).            (9)

The error constants are uniform in the entire unit ball. The dyadic mean (5) has the same limiting constants and rate. Ordinary unweighted dyadic prime averages have these same estimates, since log p/L=1+O(1/L) uniformly there and the prime number theorem normalizes the total (its standard error is much smaller than L^-c). This uniformity upgrades convergence of individual fixed harmonic tests to a TV statement.

## 4. True terminal pair law and oriented phase

Let E be the actual set of unordered twin pairs with both primes greater than 3. Let tau be the first hitting time of a terminal state for the actual Markov chain, including tau=0 if the starting state is terminal. We have the deterministic bound tau<=C log p proved in section 1. Choose arbitrary bounded real data phi on E, and let Pair(p_tau) be the reached terminal pair. The functions

    h_phi(p)=E_p phi(Pair(p_tau)),
    a_phi(p)=E_p [(-1)^tau sgn(p_tau) phi(Pair(p_tau))],

where sgn(q)=+1 for the lower member and -1 for the upper member, are well-defined and satisfy

    P h_phi=+h_phi,     P a_phi=-a_phi.

First-step conditioning proves both on nonterminals; terminal swaps preserve the pair data and reverse orientation. If |phi|<=1 both functions have sup norm at most 1. This allows arbitrary simultaneous opposite boundary data on the true terminal pairs, finite or infinite, with no independence assumption.

Let the source be uniform among all actual primes in (x,2x], and let nu_x be its terminal pair hitting law. By (9) the expectation of every bounded phi converges with error O_c(L^-c) uniformly in phi. For x,y large,

    sup_|phi|<=1 |int phi d(nu_x-nu_y)|
                    <= C_c[(log x)^-c+(log y)^-c].

The left side is the signed total variation norm (twice probability-law TV). Thus nu_x is a Cauchy family of probabilities on the countable actual pair set in TV, and its limit nu is itself a countably additive probability, with TV(nu_x,nu)=O_c(L^-c). This recovers the earlier ordinary positive entrance-limit principle at an explicit uniform rate; we distinguish this from the R21 rare-tag per-label relative law.

By (8) the signed measure on E that assigns to each pair its expected parity-adjusted orientation (-1)^tau sgn(p_tau) has TV norm O_c(L^-c), since its integral against every |phi|<=1 is exactly the averaged a_phi. In particular the limiting adjusted orientation distribution splits half-half within each pair, simultaneously in TV. It is not merely a cancellation of the total orientation across possibly canceling different pairs.

More strongly let t be ANY integer >=C log(2x), large enough to exceed the deterministic nonterminal depth bound for every source p. All such actual chain rows are already on their true terminal pairs. At time t the pair is unchanged and its orientation is (-1)^(t-tau) sgn(p_tau). Therefore the whole oriented prime distribution of the time-t state from the uniform source slab is within O_c(L^-c) TV of the canonical probability obtained by splitting nu's mass on each genuine pair equally between its two members. There is no Cesaro averaging and the error is uniform in t in this range. This is an averaged source law, not convergence of the transition kernel from every individual root (each terminal orbit continues its deterministic two-cycle).

A useful one-sided tail consequence: nu_x cannot hit a pair whose lower member exceeds 2x, since nonterminal steps decrease and an initially terminal source has pair minimum <=p. Comparing with nu and choosing x proportional to Y with 2x<Y gives

    nu{pairs with lower member>Y} <<_c (log Y)^-c.

It is an upper tail, not evidence of new terminal pairs. A finite E is compatible with all these conclusions.

## 5. Common dynamics and limitation

The Collatz accelerating map also has the true terminal swap 1<->2. On every actual state known to hit that pair, its parity-adjusted orientation is an analogous antiphase observable. The issue is different: convergence of every positive integer to that pair is not established; even a density-one repair statement cannot remove a fixed exceptional integer (R84). Conversely the ATG nonterminal descent for this chain is exact on every prime state; its open problem is whether there are infinitely many terminal pairs.

On 2-adic Collatz, the parity itinerary identifies the Haar system with the one-sided fair Bernoulli shift (R83). In that nonatomic system bounded measurable antiphase eigenfunctions are zero almost everywhere: invariance makes their mean zero, and mixing gives <f composed with T^j,f> tending to zero, whereas the eigen-equation makes its magnitude ||f||_2^2. The +1 invariant observables are constant almost everywhere by the same argument. This is about Haar, not counting the positive integers, which are a null set there. No such Haar assertion establishes actual positive-integer phase balance or excludes isolated exceptions. For actual integer antiphase f one gets the exact even/odd relation sum_{n<=2N} f(n)=-sum_{m<=N} f(m)-sum_{m<N} f(3m+2); the latter progression is not automatically representative for the unknown f. In R86 it is specifically (1), a uniform arithmetic comparison, that closes the analogous prime-chain relation.

Thus the new proved phenomenon on the actual ordinary-prime source is quantitative phase balance and a uniform terminal-pair limit without Cesaro, regarding all actual existing terminals. It neither assumes nor proves twin-prime infinitude and does not transfer an unknown adjacent true-prime correlation or establish an implication with Collatz.
