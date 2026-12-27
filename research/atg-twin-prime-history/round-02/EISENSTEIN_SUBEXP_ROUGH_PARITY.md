# Actual parity in the prescribed Eisenstein norm cohort with growing roughness

2026-12-27. A further consequence of the external theorem statements in Hughes, [arXiv:2612.15815v1](https://arxiv.org/pdf/2612.15815), Theorem 7, and classical Selberg–Delange. This is not a Lean verification or an estimate at polynomial roughness. It keeps the actual shifted-prime population and the fixed field K=Q(sqrt(-3)).

Let L=log X, H=log L and choose fixed 0<α<1/2. Write Z=exp(L^α), and retain the earlier b(m), S_X and c_b definitions from EISENSTEIN_HUGHES_DISTRIBUTION_AND_MARKED_COHORT. Set

    S_X(Z) = { m ∈ S_X : P^-(m)>Z },
    C_* = 3 c_b ∏_{q≥5 prime}(1-1/(q-1)^2),
    R(Z) = ∏_{q≤Z, q≡1(3)} (1+1/q)^(-1) ≍ (log Z)^(-1/2).

Then, for fixed η satisfying 0<η<1/4−α/2,

    |S_X(Z)|
      = C_* R(Z) X/L^{3/2} × (1+O(L^{−(1−2α)} H^C
                                    + L^{−1/4+α/2+η})),          (1)

and

    | sum_{m∈S_X(Z)} μ(m) | ≪ X L^(−7/4+η)
                              + X L^(−5/2+α/2) H^C.             (2)

In particular, with a fixed positive power of L saving in relative error (depending on α),

    #{m∈S_X(Z): μ(m)=+1}
        ∼ #{m∈S_X(Z): μ(m)=−1}
        ∼ (C_*/2) R(Z) X/L^{3/2}.                               (3)

All m are squarefree, so μ(m)=Liouville(m). This is genuine one-sided prime-conditioned parity among the split-only **rough** norms. The scale of the supply is X/L^{3/2+α/2}, and does not reach polynomial roughness, the P2 scale or the twin scale.

## Proof

The two multiplicative functions f_+(m)=b(m)1_{P^-(m)>Z} and f_−(m)=μ(m)f_+(m) are bounded by the same majorant b. For b the harmonic-density interval condition (1.1) of Hughes Theorem 7 holds with δ=1/2 and fixed E0. Therefore the actual sums with weight log p for p∈(X,2X] and m=p+2 differ from their Cramér model, for a sufficiently large fixed B and w=L^B, by O_η(X L^(-3/4+η)). This is uniform in the two functions and their X-dependent Z.

For completeness evaluate the model at this larger Z; it is not a formal extrapolation of a fixed-conductor model. The uncut Dirichlet series B_+(s)=∏_{q split}(1+q^(-s)) is ζ(s)^(1/2)L(s,χ_3)^(1/2) times an absolutely convergent Euler product on Re s>1/2. Its signed counterpart B_−(s)=∏_{q split}(1−q^(-s)) has exponents −1/2 at both factors. Classical Selberg–Delange hence gives, with Y→∞,

    ∑_{m≤Y} b(m) = c_b Y/(log Y)^(1/2) + O(Y/(log Y)^(3/2)),
    ∑_{m≤Y} μ(m)b(m) = O(Y/(log Y)^(3/2)).

The cutoff P^->Z changes these series by the finite Euler corrections U_+(s)=∏_{q split≤Z}(1+q^(-s))^(-1) and U_−(s)=∏_{q split≤Z}(1−q^(-s))^(-1). If u_±(r) are their coefficients, then |u_+(r)|=u_−(r). In this growing cutoff range, Mertens and its log-weighted version give

    ∑_r |u_±(r)|/r ≪ L^(α/2),
    ∑_r |u_±(r)| log r/r ≪ L^(3α/2),
    ∑_r |u_±(r)| r^(−1+c/√L) ≪ L^(α/2)                       (4)

for a fixed c>0. To see the last uniform estimate, its Euler logarithm exceeds the σ=1 logarithm by at most O(L^(α−1/2)), using q^(c/√L)−1 ≪ (log q)/√L for q≤Z and ∑_{q≤Z}(log q)/q ≪ log Z. This is bounded, indeed tends to zero.

Convolve the Selberg–Delange sums with u_± on the dyadic translated slab (X+2,2X+2]. Split the convolution at r=√X; its tail is O(X exp(−c'√L) L^(α/2)) by (4). On the other terms use the mean-value expansion of (log(X/r))^(-1/2) about L to get, by the first two bounds in (4),

    ∑_{m in slab} f_+(m)
       = c_b X R(Z)/√L + O(X L^(−3/2+3α/2)),
    ∑_{m in slab} f_−(m) ≪ X L^(−3/2+α/2).                    (5)

For the signed bound no first-order expansion is needed. The two shifted endpoints change the arithmetic dyadic main by O(1) only.

The rough support has (m,ℓ)=1 for every squarefree ℓ on primes ≤w, since w<Z. Every test for q|m−2 at q≥5≤w is exactly one UNIT residue. At 2 and 3 it always passes. Expand the Cramér sieve for these tests with fixed dimension, block depth h=2ceil H and moduli ℓ≤w^(4h+2)=exp(O(H²)), as in the preceding note. By character orthogonality, the principal term for each unit residue is the appropriate sum in (5) divided by φ(ℓ).

For each nonprincipal character χ modulo ℓ, the twisted uncut series has L(s,χ)^(±1/2)L(s,χχ_3)^(±1/2) and an absolutely convergent correction. Both primitive factors are nonprincipal since (ℓ,6)=1. Removing split primes through Z multiplies it by the finite factors (1±χ(q)q^(-s))^(-1); these are bounded in modulus by the last product of (4), everywhere on Re s≥1−c/√L. Any induced factors are likewise bounded by a fixed power of H (or L, which suffices). On the common classical zero-free rectangle with height exp(c''√L), conductors ≤3 exp(O(H²)), their positive and negative half powers are analytic except for at most one possible primitive real exceptional character in the whole conductor range. The standard lower bounds for the nonexceptional L-functions in a slightly smaller zero-free rectangle are inverse powers of log(conductor × height), sufficient to bound the reciprocal powers and apply the truncated Perron contour. Thus each nonexceptional twist contributes O(X exp(−c'√L)L^C), whose sum over these moduli and characters is still negligible. The possible exceptional twist is treated absolutely by the unsigned uncut sum O(X/√L). Its conductor q* is >L^A for every fixed A by Siegel's theorem; its twists can occur only when q*/gcd(q*,3) divides ℓ and at most twice per ℓ. Summing their 1/φ(ℓ) weights gives ≪H/φ(q*/gcd(q*,3)), negligible to every fixed needed log power. This argument is insensitive to the rough cutoff because |f_−|=f_+≤b.

Summing the principal errors in (5) uses ∑_{ℓ smooth sf}1/φ(ℓ)≪H; Cramér's normalization c_w=∏_{q≤w}q/(q−1) adds another factor O(H). The upper and lower block sieve weights approximate the product of local surviving probabilities ∏_{5≤q≤w}(1−1/(q−1)) with relative error O(e^(-h)). For the signed model, directly multiplying the pointwise inequalities by f_− would reverse one of them; instead use a chosen upper approximation and bound its absolute error against f_+ by the difference of upper and lower approximations. The resulting additional signed error is O(X R(Z)/√L · e^(-h)) plus the already controlled congruence errors, after normalization. This proves the model weighted mean and bound

    T_+ = C_* X R(Z)/√L + O(X L^(−3/2+3α/2) H^C),
    T_− ≪ X L^(−3/2+α/2) H^C.

Here extension of the local convergent product to all q≥5 costs O(1/w) relative and is absorbed by increasing B. The identity of its individual factors is [q/(q−1)] (1−1/(q−1))=1−1/(q−1)^2, and at 2,3 the normalization supplies 2·(3/2)=3.

Finally apply the initial uniform Hughes error and divide the actual sums by L. Removing log p= L+O(1) adds O(|S_X(Z)|/L) in the positive/signed unweighted comparison. For the signed estimate this correction is O(X L^(−5/2−α/2)), covered by (2). Since R(Z)≍L^(−α/2), the relative errors in the positive comparison are O(L^(−1+2α)H^C + L^(−1/4+α/2+η)); both tend to zero under the chosen range. The signed count divided by the positive main is O(L^(−1/4+α/2+η) + L^(−1+α)H^C), proving the claimed parity split.

## Limit of the result

The actual support here shrinks and the parity is measured on the same integers, not relative to a stochastic local model. However the log-weighted comparison error from Theorem 7 is O(X L^(−3/4+η)), which is too large for a true prime/near-square semiprime atom of mass X/L. It would be incorrect to let α reach 1 or to shrink the error by modeling an already-rough split majorant without maintaining the theorem's fixed harmonic-density interval lower bound and fixed constants. The theorem neither supplies polynomially rough split-only parity nor a prescribed-field P2 cohort.
