# The signed shifted-prime covariance as an infinite Dirichlet series

2026-12-27. This note concerns the actual complete prime population in `actual-shifted-prime-covariance.md`. It gives a genuine uniform complex-analytic limit on one half-plane, and proves why its analytic continuation does not commute with the real-population limit at the crucial endpoint. It does not prove a lower bound for twin primes.

## 1. Exact all-prime-power transform and its unknown residue

Let P be primes in [X,2X], m=|P|, L=log X, and t the number of genuine gap-two pairs in P. All gaps g below count unordered actual prime pairs with their multiplicities. For any prime power Q>=2 put

    c_Q(g)=1_{Q|g-2}+1_{Q|g+2}-2 1_{Q|g}.

Divisibility of zero is included. On Re(s)>1 define

    F_X(s)= sum_{Q>=2} Lambda(Q) Q^{-s} sum_{g>=2} c_Q(g),
    G_X(s)= sum_{g>2} sum_{Q>=2} Lambda(Q) Q^{-s} c_Q(g).

Here Q runs over prime powers, equivalently all integers >=2 with ordinary von Mangoldt weight. The second function is a finite Dirichlet polynomial since all its nonzero arguments g,g±2 are positive and at most X+2. In particular G_X is entire. For a true gap two the layer contribution is 1+1_{Q|4}-2 1_{Q|2}, exactly one at every layer except at Q=2 (zero) and Q=4 (two). Hence, with no limit or conjecture,

    F_X(s)=G_X(s)+t Z(s),                                      (1)
    Z(s)= -zeta'(s)/zeta(s) + log(2)(4^{-s}-2^{-s}).

The right side provides meromorphic continuation of F_X for **every finite X**, whether t is zero or not. Its residue at s=1 is precisely t; the pole locations of the zeta logarithmic derivative, even with RH, do not certify nonzero residue in this multiple. In particular existence of the continuation is not a twin-prime criterion. At a zero rho of zeta the residue of the same multiple is -t times the multiplicity, not one independently known by RH.

## 2. Actual prime populations: a uniform holomorphic limit on Re(s)>0

Define

    C(s)= sum_{p odd prime} p log p / [(p-1)^2(p^{s+1}-1)].

It is holomorphic on Re(s)>-1 by locally uniform absolute convergence. In particular

    C(0)=sum_{p odd} p log p/(p-1)^3=C>0,

exactly the principal constant in the previous small-place / three-prime circle calculation.

**Proposition.** For every fixed sigma0>0 and every A>0, uniformly on the entire closed half-plane Re(s)>=sigma0,

    G_X(s)/m^2 = -C(s) + O_{sigma0,A}(L^{-A}).                 (2)

Proof. We may take 0<sigma0<=1/2 by decreasing it. Choose fixed B>(A+2)/sigma0, and Q0=L^B. For Q<=Q0 let N_b be the number of actual primes p∈P with p≡b mod Q. Expanding the square gives the exact identity

    sum_{g>=2} c_Q(g) = m (1-1_{Q|2}) - E_Q,
    E_Q=(1/2) sum_{b mod Q} (N_b-N_{b+2})^2.                 (3)

On this fixed polylogarithmic range, Siegel–Walfisz gives N_b=m/phi(Q)+O_B(X exp(-c_B sqrt L)) for unit classes, and zero for nonunits when X is sufficiently large. If Q=p^j with p odd, exactly 2p^{j-1} classes change from unit to nonunit or conversely upon addition of two. If p=2 no class changes unit status. Thus E_Q/m^2 has main 1/[p^{j-1}(p-1)^2] for odd p and zero for p=2, with aggregate error smaller than every fixed inverse power of L even if the sum has absolute weights Lambda(Q). The m term in (3) and deleting the t gap-two contributions are also negligible, since t<=m and Q0 is polylogarithmic. All estimates are uniform in the imaginary part of s as |Q^{-s}|<=1. The resulting main term is

    -sum_{p odd,j>=1,p^j<=Q0} log p p^{-js}/[p^{j-1}(p-1)^2].

Extending to all p,j costs O_{sigma0}(Q0^{-sigma0}), e.g. take out Q0^{-sigma0} and use absolute convergence of the displayed positive sum at s=0. Its geometric series in j is exactly -C(s).

For the actual integers at Q>Q0, each left prime has at most O(X/Q+1) possible partner integers in each of the congruence classes g=0,±2 modulo Q. This bounds the absolute count for all g>2, with no assumption on mean square prime progressions at large moduli. No Q>X+2 occurs. Chebyshev's bound for sum_{n<=x} Lambda(n) and partial summation, together with m~X/L, give

    m^{-2} |large-Q part of G_X(s)|
      ≪ (X/m) sum_{Q>Q0} Lambda(Q) Q^{-1-sigma0}
         + m^{-1} sum_{Q<=X+2} Lambda(Q) Q^{-sigma0}
      ≪_{sigma0} L Q0^{-sigma0} + L X^{-sigma0}
      = O_{sigma0,A}(L^{-A}).

This proves (2). In particular no use of a conjectural prime-pair law has entered the uniform complex limit.

## 3. An explicit noncommuting analytic limit at s=0

On each strict non-twin gap g>2 the elementary identity sum_{d|n} Lambda(d)=log n gives

    G_X(0)=sum_{g>2} log(1-4/g^2).

Each possible even gap 2j, j>=2, occurs at most once for each fixed left prime, and product_{j>=2}(1-1/j^2)=1/2. Therefore

    -m log 2 <= G_X(0) <= 0,
    lim_{X->infty} G_X(0)/m^2 = 0.                             (4)

But the holomorphic limit from the half-plane in (2) has a unique analytic continuation through s=0, and its value there is -C, strictly negative. In particular

    lim_{sigma downarrow 0} lim_{X->infty} G_X(sigma)/m^2=-C,
    lim_{X->infty} lim_{sigma downarrow 0} G_X(sigma)/m^2=0.    (5)

This is a rigorous boundary-layer obstruction on actual primes. It is stronger than simply saying that analytic continuation is unavailable: the limiting function **does** analytically extend, and continuation gives the **wrong** population limit at zero. In particular G_X(s)/m^2 cannot be locally bounded on any fixed complex neighborhood of zero uniformly in all large X. Otherwise Montel's theorem gives a locally uniformly convergent subsequence, the identity theorem makes its limit -C(s) there, and (4) contradicts this at zero. The analytic limit is locally uniform strictly to the right, not across zero. The missing uniformity is essential and cannot be supplied by RH pole locations or by continuing C(s). This analytic obstruction agrees exactly with the earlier unconditional cancellation of small and very large prime places at s=0.

The logarithmic error in (2) is arbitrary-power but does not give error exponentially small in L. For a further Mellin transform in the macro scale, these are not power savings in X; an analytic continuation of that new transform across its convergence boundary would still need a new estimate, not just termwise continuation of (1).

## 4. The precise pole-scale observable needed to see actual twins

For fixed u,v>0, u≠v, subtract the two true transform values at s=1+u/X and s=1+v/X. Since each nonzero gap contributes at most O(L^2) to the absolute derivative of G_X on the real interval s>=1 (use sum_{Q|a} Lambda(Q)=log a), that derivative is O(m^2 L^2). The Laurent expansion of Z is Z(s)=1/(s-1)+O(1) with analytic remainder. Thus (1) proves

    [F_X(1+u/X)-F_X(1+v/X)]/m^2
      = (t X/m^2)(1/u-1/v)+O_{u,v}(L^2/X + t/(m^2 X)).       (6)

At fixed Re(s)>1 the twin part t Z(s)/m^2 tends to zero even with the trivial t<=m, while in this shrinking scale it is as large as the target constant if the expected twin density holds. A positive lower bound of the appropriate signed left hand side in (6) would give a twin lower bound of order X/L^2. This is the actual additional information needed. Deriving it from (2) is impossible: (2) concerns only G_X, and (1) has explicitly put t into the tail; treating the full F_X as a uniformly known smooth family near s=1 would assume the missing residue. No sign or size of this pole multiple is obtained here.

## 5. Why the existing zeta and circle results are not that information

**Conrey–Keating**, *Pair correlation and twin primes revisited*, [primary preprint arXiv:1604.06124v2](https://arxiv.org/pdf/1604.06124), pp. 2–5, Theorems 1 and 2: they use coefficients I_{alpha,gamma}(n)=sum_{de=n}mu(e)d^{-alpha}e^{-gamma} of zeta(s+alpha)/zeta(s+gamma), whose alpha derivative at zero gives -Lambda(n). The GRH in Theorem 1 evaluates a double-residue / Ramanujan-sum expression C_{alpha,beta,gamma,delta}(s) in terms of a diagonal Rankin–Selberg factor B. That expression is the proposed off-diagonal main term, not the actual off-diagonal prime correlation. Theorem 2 separately requires a uniform ratios conjecture **or** the conjectural shifted I-coefficient correlation of their Conjecture 1. Their §2.2 distinguishes the heuristic delta-method replacement of the actual shifted coefficient average from the subsequent evaluation. Thus the existing Dedekind/Dirichlet GRH cannot be used to turn this Euler-product calculation into a theorem about our t. The two alternative conjectural inputs giving the same averaged formula do not prove either input from GRH.

**Goldston–Montgomery and short-interval variance.** The scale and the error both matter. For an elementary exact demonstration let a_n=Lambda(n)1_{X<n<=2X} extended by zero, C_h=sum_n a_n a_{n+h}, and W_H=sum_{j∈Z}(sum_{i=1}^{H}a_{j+i})^2. Then

    W_H=H C_0 + 2 sum_{1<=h<H}(H-h) C_h,
    W_3-2W_2+W_1=2 C_2.                                      (7)

Here C_2 counts actual twin pairs with logarithms, with negligible O(sqrt X L^{O(1)}) prime-power contributions. For each fixed H, PNT gives C_0~X L and the finite collection of nonzero shifts has C_h=O_H(X) by a two-form upper-bound sieve (prime powers negligible). Hence the first-order fixed-H statement W_H~H X L is already unconditional and contains no positive lower bound for C_2. Recovering C_2 at its own scale X via (7) requires the subleading constants / o(X) errors **at fixed H=1,2,3**. The known relation between strong zero pair correlation and prime short-interval variance at macroscopic power lengths is not this microscopic statement. Even extending a first-order variance asymptotic to all fixed H while preserving relative o(1) error would not suffice. See the actual assumptions and scale ranges in the [Goldston–Montgomery quantitative extension, Languasco–Perelli–Zaccagnini (2012)](https://doi.org/10.1016/j.jmaa.2012.04.058) and [Chan, *More precise pair correlation of zeros and primes in short intervals*](https://arxiv.org/abs/math/0206292); no unproved uniform extrapolation is invoked in (7).

**Korevaar's Tauberian criterion.** In the genuine prime-pair Dirichlet series D_2(z)=sum_{n>=1}Lambda(n)Lambda(n+2)n^{-z}, proving any nonremovable boundary singularity at z=1 suffices for infinitude. Indeed if only finitely many genuine twin pairs exist, all other supported terms have at least one proper prime power. The number of such n<=x is O(sqrt x L^{O(1)}), so that remainder defines a holomorphic function on Re(z)>1/2. For the stronger Hardy–Littlewood asymptotic, Korevaar, [*Distributional Wiener–Ikehara theorem and twin primes*, Corollary 2.1](https://doi.org/10.1016/S0019-3577(05)80013-8), gives an equivalent local pseudofunction boundary criterion for D_2(z)/z minus its expected simple pole. His related paper [*Wiener–Ikehara by complex analysis*, §6, equation (6.3)](https://pure.uva.nl/ws/files/3884512/41210_S0002_9939_05_pdf#page=10) states the analogous criterion without the 1/z normalization. These are Tauberian equivalences, not proofs that the required boundary behavior holds. The exactly continued finite-slab F_X(s) in (1) is a different Dirichlet series, in the *modulus* variable s. Its known zeta pole is multiplied by the unknown actual pair count. Confusing it with the genuine population-scale D_2(z), or summing the continued finite-slab expressions without new convergence control, merely reintroduces the same unresolved coefficient.

Conclusion: (2), (5), and (6) are unconditional evaluations of the actual shifted-prime covariance. They isolate a sharp failure of analytic limit interchange at the exact total-gap endpoint, and a separate pole scale where the twin term becomes detectable. They do not provide a positivity estimate for that pole coefficient or a new singularity theorem for D_2.
