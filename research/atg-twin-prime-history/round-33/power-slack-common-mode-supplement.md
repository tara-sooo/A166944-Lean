# R33 supplement: the common-mode estimates at genuine polynomial allocation slack

This extends only the phase/frame results of `common-phase-and-high-mode-frame.md` to the lead's **unseparated physical** polynomial slack S=x^ε from R32, `polynomial-slack-physical-triangle.md`. No earlier fixed-K result is changed. Dirichlet GRH and the fixed-power rough proxy of R31 are assumed as before; m is supported on R=x^σ-rough rows, every actual q=2ed is R-smooth, and we retain actual prime n in the lower-middle extraction. We do not assume any Fourier separation of the original allocation weights, and do not identify the actual R32 exceptional space by rank alone.

Let UV≈x with U/V power-large, d~D, E=U/(DS), real e∈[E L^{-C_s},E] for the direct physical allocation. An actual column contains at most S_c=O(S L^{C_s}) possible points of one unit AP modulo q≈U/(S L^{O(1)}), and its true weight at each point is log-bounded independently of S. The direct physical Cauchy error scale is UVS times an arbitrary negative log power, not UV; R32 gives the actual positive exceptional-rank bound r≪(U/V)S^{-2}L^C in its strict triangle subrange. The following estimates have the correct polynomial S costs.

## 1. Principal Mellin-Bessel at polynomial phase lengths

The nonprincipal Mellin-Bessel estimate of the companion note is already valid for polynomial M because the actual R31 GRH bound is √U L^C all the way to polynomial heights. In precise terms, for a grid of real frequencies of modulus O(M) and fixed separation, with M≤x^C, the Fourier synthesis on a fixed compact log interval has uniform L² operator norm (smooth physical Fourier kernels with summable separated decay). Truncate the Mellin integral at |v|≤C_0M, use ∫|P(v)|²≪UM L^C, and pay the larger tails by nonstationary integration by parts, using the GRH log bound to any prescribed polynomial cutoff and the trivial U bound afterwards. The same proof works with the actual prime/rough interval cutoff and with multiplication by a smooth endpoint taper of bounded variation.

For the principal character of the fixed-power α, one needs more than cell cancellation on a fixed log-height range. In fact R31's log-sharp fixed-power rough-prime estimate also yields

\[
            |P_\alpha(v)|\ll L^C\left(\sqrt U+\frac{U}{1+|v|}\right)                 \tag{1}
\]

uniformly at polynomial heights for the principal twist on the R-smooth modulus support. Here P_α(v)=sum_{m∈I}α_m(m/U)^{iv}. To see this, use the finite cycle-index Dirichlet polynomial F_t(s) of R31 at t=σ,γ. For principal χ its P_1(s) has continuous main ∫_{x^t}^{2U}y^{-s}dy/log y and error O(L^C) on Re(s)≥1/2 up to polynomial heights, by the log-sharp twisted prime formula and real partial summation. The main is ≪U^{1−Re(s)}/(1+|Im s|) times a fixed log power whenever 1/2≤Re(s)≤1+1/log U, by integration in log y. The terms P_a for a≥2 are absolutely bounded by a log power on this strip. Apply Perron to F_t(s−iv), moving to the **curved** contour

\[
 \Re s=\max\left(\tfrac12,1+\frac{1-\log(1+|\Im s-v|)}{\log U}\right).
\]

The main P_1(s−iv) is log-bounded on that contour since U^{1−Re(s)}≤C(1+|Im s−v|); near Im(s)=v the contour stays to the right of 1. The finite polynomial has no pole. All finitely many prime-count terms are therefore log-bounded. The Perron integral is at most a fixed log power times √U plus

\[
                 U\int_{-T}^{T}\frac{dw}{(1+|w|)(1+|w-v|)}
                  \ll U\frac{\log(2+|v|)}{1+|v|}.
\]

Horizontal/truncation errors are negligible at a sufficiently large polynomial height, as in R28. This proves (1) for each exact rough test on every subinterval, and then for α by partial summation with its R31 cell coefficient of bounded variation independent of precision. The optional endpoint taper also has bounded variation. At low |v|≤L^{B_1} retain the sharper exact-cell principal bound U L^{-A'} for any prescribed precision, chosen after B_1. Splitting the central Bessel energy at this log height, choosing B_1 large after the accuracy, and using the integrable (1+|v|)^{-2} decay for larger |v| gives

\[
 \boxed{\quad\sum_\ell\left|\sum_m\alpha_m e(\lambda_\ell t_m)\right|^2
              \ll_A UM L^C+U^2L^{-A}.\quad}                       \tag{2}
\]

Here t_m are the common scaled grid coordinates, not the roughness exponent. The nonstationary Mellin tails obey the same bound: if M is polynomial use (1) all the way to a large polynomial cutoff; if it is smaller choose the central cutoff max(C_0M,L^B) and the cell precision accordingly. Thus (2) also covers the original fixed-log range. Importantly the principal approximation does **not** claim arbitrary log saving relative to U pointwise for all intermediate heights, only the square-root main plus the displayed damping and the integrated bound (2).

## 2. Polynomial-slack actual low-conductor frame

Use the exact short-AP interpolation of the companion R33 note, with DFT normalization ∑|b_{c,ℓ}|²≤L^C independent of S. The grid frequencies λ_ℓ=ℓ N/(qS_c) are separated≈1 and of size O(S_c). The nonprincipal (1 of companion)/principal (2) Bessel estimates give actual character-coefficient grid energies O(U S_c L^C) and O(U S_c L^C+U²L^{-A'}), respectively. The actual inverse class a=c_{e,d}n^{-1} mod q and prime-n Gram bound V+N_T(q)√V L^C from R31 still hold, together with the alternative Gram bound φ(q) by enlargement to all unit residues (V<q). For fixed d,e this yields the same estimate as (4) of the companion note with S_c replacing the log-sized column count. Sum the at most O(U/S) actual pairs (d,e), using τ(q)≤L^Cτ(d) and fixed divisor moments over d. Consequently

\[
 \boxed{\quad\sum_{d,e,n\ {\rm prime}}|\langle\alpha,W_{\le T,c}\rangle|^2
  \ll_A UVS L^{-A}+V S^2 L^C+ L^C\min\{S^2(TV+T^2\sqrt V),SUT\}.\quad}            \tag{3}
\]

The additional principal term VS² comes from the UM square-root part in (2), and is power-small relative to UVS in the actual R32 range. Thus the full-residue branch keeps the cutoff T≤V/L^B wholly independent of S; the other branch permits T≤√(U/S)V^{1/4}/L^B, with B sufficiently large after the fixed accuracy. The other first power term is negligible by the actual height margin. All log exponents come from fixed geometry, prime GRH, cutoff, and fixed moments, not from an exponent of S hidden in a log power.

The full-period trace bound for this low part is ≪VT S²L^C, still power-small relative to UVS at both stated cutoffs, since TS/U is power-small in R32's strict range. The original physical Schur test gives ∑_d||W_d^*α||²≪UVS L^C; combining these bounds removes the low part and its mixed and diagonal terms at the actual Cauchy threshold. Class-constant removal remains the original already small R32 quadratic error, so no log-sharp polynomial-time Mellin claim is needed for the centered vector b_d itself.

The common integer-phase approximation also works at polynomial slack. The exact λ_ℓ=ℓ N/(qS_c) differ from ℓ by O(1), and the Fourier series of the smooth periodic endpoint-truncated interpolant can be cut at M_0=O(S L^{C_s}+L^{C(A,B)})≈S up to log powers. Since its ℓ¹ DFT bound is at most sqrt(S_c)L^C, integration by parts at frequencies beyond twice max λ_ℓ gives tail O(sqrt(S_c)L^C δ^{-r} M_0^{1-r}), power-small for fixed sufficiently large r and δ=L^{-B}. As before the added error entries remain on the actual AP, and the divisor-moment incidence count of the companion note plus column Cauchy bounds their paired-error squares by UVS times an arbitrarily negative log power. The endpoint cutoff itself costs at most UVS L^C sqrt δ by the true physical operator bound. Thus the same common primitive-character/integer-mode dictionary is available for the real polynomially long short-AP grid, without pretending that its distinct nearby frequencies were independent.

## 3. Sparse selected high-conductor mode projection at polynomial M

Let \(\mathcal H_R=\ell^2\{m\in I:P^-(m)>R\}\), let C be any specified finite collection of distinct primitive characters of polynomial R-smooth conductors, possibly large, and let M be any integer of polynomial size. We study the genuine span of v_{χ,j}(m)=χ(m)e(jt_m), χ∈C, |j|≤M, in this ambient space, with the actual R-rough proxy α. This extension applies in particular to M≈S in the direct physical dictionary above.

The same-χ block of the Gram has lower bound cU/L as soon as M≪sqrt U/L^C. Here one need not lose power errors from the I_σ continuous density approximation at polynomial M. For F(t)=sum_{|j|≤M}c_j e(jt), all sufficiently large primes m in I are R-rough, so

\[
 \sum_{m\in I}I_\sigma(m)|F(t_m)|^2\ge\sum_{m\in I,\ m\ {\rm prime}}|F(t_m)|^2.
\]

The RH prime-count estimate uniform on every subinterval gives the continuous prime main plus error O(sqrt U L^C (sup|F|²+Var(|F|²))). Exactly by Fourier orthogonality and Bernstein's L² derivative inequality, sup|F|²≤(2M+1)∑|c_j|² and Var(|F|²)≤2||F||₂||F'||₂≪M∑|c_j|². The main ∫_I |F|² dt/log t is ≥cU/L∑|c_j|². Thus at the stated log margin the error is smaller than half this main. No I_σ power-error loss or restriction tying M to σ is needed.

For distinct χ,ψ, their product on the common unit group is nonprincipal. Since all rows are R-rough and their conductors R-smooth, this is the exact restricted character value (no nonunit correction). Their off-diagonal Toeplitz block coefficients sum in square to O(UM L^C) by the polynomial-length nonprincipal Bessel estimate, so its operator norm is ≤sum of their absolute coefficients ≪sqrt U M L^C. Consequently if

\[
                        |C|(2M+1)L^{C_1}\le\sqrt U                 \tag{4}
\]

for a sufficiently large fixed C_1, the full actual dictionary's Gram has lower bound c'U/L. Its true orthogonal projection P_{C,M} therefore satisfies, by the same norm-square correlation argument as in the companion note and with (2) for a possible principal mode,

\[
               \boxed{\|P_{C,M}\alpha\|^2
                         \ll_A |C|(2M+1)L^C+U L^{-A}.\ }          \tag{5}
\]

This is valid at polynomial M and for the actual endpoint-tapered α as well. No new estimate for an arbitrary subspace of that dimension is claimed.

For orientation only, the R32 rank bound r≪(U/V)S^{-2}L^C and M_0≈S up to log powers are **numerically compatible** with (4) for a selected family of O(r) distinct characters when √U≤VS/L^B with a suitable margin. In exponent notation this includes v=log V/L>(1−2ε)/3 strictly for S=x^ε; it is a narrow nonempty possible part of the fixed-power proxy's lower compact range when the independent R32 triangle margins also hold. This arithmetic scale compatibility is not a proof that its actual positive exceptional space is contained in such a selected span. The original AP column requires a full unit-character expansion; phase compression alone does not sparsify its conductor family. The missing assertion remains an actual spectral/character structural comparison for the high part, not a rank calculation.
