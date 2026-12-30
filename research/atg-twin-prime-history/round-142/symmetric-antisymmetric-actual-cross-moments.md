# Common actual half-divisor response matrix: quadratic midpoint included

This is the R140--142 physical half-comparator, not the separate h=.0323 raw-Vaughan weight. Use both orientations of the same odd difference-2 pairs of the half-slab, `L=log x`, `H_0=log L`, `M=Pi_2 x/L^2`, `C(X,Y)=sum X(m)Y(y)/M`. Let `f(t)=F(1-2t)` be the fixed accepted degree-11 odd-polynomial construction with F'(1)=2079/1781 and a_f=2 log2−3513/7124. Put `g(t)=(1-2t)^2`. For any fixed polynomial b with b(0)=1, b(1/2)=b'(1/2)=0, define the exact W_b and actual A_b as in R140 (squarefree half-divisor sum, and the genuine two-prime value 1−b(t) at its smaller log factor). Assume A_b nonnegative if used as a positive source. In particular A_g(t)=4t(1−t), a_g=2.

## 1. Quadratic midpoint on a real weighted two-prime source

For *either* actual source A_c (c fixed polynomial with `A_c(t)=O_c(t)` and bounded), the new needed boundary estimate is

    sum_{D<d<=sqrt(x+O(1)), d odd} sum_{q<=s true odd primes,
             qs in partner half-slab, qs=±2 mod d} 1 = O_B(x H_0^2/L),     (1)
    D=sqrt(x)/L^B.

Here B is any fixed positive constant. This estimate keeps the literal fixed difference and ordinary actual prime factors; squarefree restriction and the A_c weight may be dropped for this positive upper. For q=2 there are no odd source rows; for odd q any q|d would make qs=±2 mod d impossible, so the s class is a unit. Split q at sqrt(x)/L^K with any fixed K>2. On the smaller q range the interval length of s is comparable to x/q, greater than d by a power of L. Brun--Titchmarsh for that interval gives

    O(x/[q phi(d) (.5L−log q)])

uniformly, since log(x/(qd))≥.5L−log q+O(1). Sum first over q≤x^.25: its weighted harmonic is O(H_0/L). On x^.25<q<=sqrt(x)/L^K use the actual prime harmonic bound over multiplicative fixed-ratio bins (Chebyshev gives O(1/log q) per bin). The remaining weight is bounded by the elementary integral

    O(int_(L/4)^(L/2−K H_0) du/[u(L/2−u)]) = O(H_0/L).

The possible final bin costs O(1/(L H_0)). Since the d reciprocal-totient mass in (1) is O_B(H_0), the smaller q part is O(x H_0²/L).

For q>sqrt(x)/L^K (and q<=sqrt(x+O(1))) the elementary congruence upper is O(x/(qd)+1). In this range `sum_q 1/q=O_K(H_0/L)` and `#q=O(sqrt(x)/L)`; likewise `sum_d 1/d=O_B(H_0)`, `#d=O(sqrt(x))`. This gives the same bound without requiring a free prime longer than d. These estimates also cover the O(1) shifted endpoints. This proves (1) entirely on genuine pairs.

On a true prime source the analogous incidence bound is immediately O(x H_0/L) by Brun--Titchmarsh at moduli d in the indicated range. All fixed b above vanish quadratically at the midpoint, so `|b(log d/log m)|=O_{b,B}(H_0²/L²)` on the omitted boundary of the moving sqrt(m) cutoff. Multiplying by (1) costs only `O_{b,B}(x H_0^4/L^3)=o(M)`, even for the actual weighted two-prime source. This repairs the *quadratic* rather than cubic midpoint boundary; the raw integer count used for the cubic choice in R140 would not suffice here. No assertion of unsigned distribution at exactly half-level is needed.

## 2. The genuinely common matrix and its limitation

After (1), R140's actual §2--3 proof applies unchanged to W_b against each source P and A_c: expand the squarefree mask only after removing the critical boundary, use ordinary BV with genuine product coefficients, the same logarithmic moduli slack, the exact small-q AP case, and the reciprocal-totient Möbius derivative. Squareful error before replacing the source is bounded by the same raw divisor moment. All c here are bounded and its source value is O_c(t) at the small endpoint, so replacing the small-q unit correction costs o(M). The proof does not require antisymmetry of b, only its prescribed polynomial and the newly paid boundary. For any fixed finite family of these b,c, the same choices of precision/cutoffs can be used, giving simultaneously

    C(W_b,P) = -2 b'(0)+o(1),
    C(W_b,A_c) = -2 b'(0) a_c+o(1).                            (2)

In particular the simultaneous actual matrix with rows f,g and columns P,A_f,A_g is

                 P                  A_f                  A_g
       W_f       4F'(1)             4F'(1)a_f            8F'(1)
       W_g       8                  8a_f                  16

up to o(1). Its leading rank is one. All relations hold for the SAME physical pairs; no comparison of separately sampled source populations has been used. The complement identity of (1) in R140 has the opposite parity for g: W_g vanishes identically for even degrees >=4, while its odd high cofactor part need not vanish. These two exact arithmetic annihilations do not enlarge the rank of (2).

The already independently analyzed R126 C* paired-block measure obeys the same **entire matrix**. Indeed the R140 tensor manuscript Eq(4) conditional evaluation uses only the Lipschitz property of the half-cut (b(1/2)=0), and its Euler derivative proof works for any such polynomial b. It gives `-2 Pi_2 w(y)b'(0)/log m + O_b(L^-2)` on each actual single-coordinate P or A_c source y, with the same bare mass and bounded unit correction. The resulting (2) is unchanged for C*, whereas its high-rough PP and AA are zero. This is not a new construction claiming literal arithmetic equality. It shows exactly why adding the new actual cross-source information, or arbitrary *finite* combinations of common polynomial rows of (2), cannot distinguish the same parity control. Cauchy inequalities for nonnegative measures also pass this positive model. In particular (2) yields no new negative-term lower of the required form `C((E_f)_+,A_f)` or `C((-E_f)_+,P)` at the actual shift; those are not ordinary product-source moments. No favorable independent signed upper for the half residual has been proved.

## 3. Newly located external parity input: exact scope on this residual

A concrete newly located primary fixed-shift result is Igor Inozemtsev, *Primes p for which Ω(p−2) is odd (Green's Problem 64)*, PALOMAR-2026-11-13-000010 v3, aiXiv:2611.01509. Registry reports Lean built at pinned commit 43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc with the three standard axioms, Lean4.35.0-rc2, Mathlib0653561. I inspected its actual pinned Challenge/Solution/Main/Infinitude/PrimeExtraction/PrimeMass modules and the literal parity-support proof (links below), not an independent local Lean rebuild. The bare `Challenge.lean` intentionally has `sorry`; `Solution.lean` imports the actual proof module, not Challenge. The stated theorem is indeed `Green64.green_64 : {p : ℕ | p.Prime ∧ Odd (Ω (p - 2))}.Infinite`, extracted from a positive mass on genuine u+2 primes and full multiplicative parity of u. `PrimeMass.lean` states an eventually positive relative weighted lower with constant `singularSeries/4` times `localizedMass Ψ (-1) L / L`; `Localization.lean` states localized mass ≥ c exp(L) L^(-221). This is not a bare natural-scale M lower.

For the present question the support is decisive, regardless of the quantitative deweighting. `ParityLiteralParityTarget.lean`, lemma `b628_parity_twenty_slot_omega434`, gives on the original nonzero ordinary coefficient

    Ω u = 20 card B + sourceOriginalPParityExponent(P,u).

Its negative-candidate proof forces that entire P-valuation exponent odd, so at least one actual P-palette prime divides u; `RoughMarkedInvariance.lean`, lemma `b618_actual_P_below_W434`, bounds every genuine P prime by exp(sqrt(L)). Thus the support of the weighted prime extraction is disjoint, for all sufficiently large x, from *every* fixed-x^h-rough parent population in the R141 truncated comparison. This is a claim about the actual u in its proof, not a general restriction on possible other odd-parity primes. Also when the nonempty ordinary band type has card B>=1 the same exact formula forces Ωu>=21, so W_f(u)=0 pointwise (if nonsquarefree, by its mask; if squarefree, by its high odd-degree annihilation). Its g contribution is confined to the small-factor tail. The existing C* parity mask with z_0=exp(L^a), a>.5, is not active on this shallow u and does not forbid such witnesses. Therefore this fresh external existence input does not provide the missing *high-rough, natural-scale* same-parity signed lower on our current actual f/g cohort. No claim that Green64 is false, that every odd shifted prime is shallow, or that the former parity impossibility statement remains true in light of the registry result is made. The cited antecedent Guo manuscript was unavailable at the pinned GitHub URL (web and connector returned inaccessible/404), so no stronger theorem is accepted from it.

Primary sources, pin 43f0988e…:
- [Registry/index with exact theorem and verification scope](https://aixiv.online/abs/2611.01509), [Palomar record](https://palomar-registry.org/entry.html?id=PALOMAR-2026-11-13-000010&version=3).
- [Actual Solution import](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Solution.lean), [Main theorem](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Green64/Main.lean), [PrimeExtraction](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Green64/PrimeExtraction.lean), [PrimeMass](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Green64/Sieve/PrimeMass.lean), [Localization](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Green64/Localization.lean).
- [Exact Ω support and negative parity](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Green64/Library/Weights/ParityLiteralParityTarget.lean), [Actual subpower P bound](https://raw.githubusercontent.com/inozemtsev/formal-math/43f0988e15c2e1b9fb28b931e6fbb0cf9f7a70cc/proofs/green64/Green64/Library/Weights/RoughMarkedInvariance.lean).

The new mathematical result in §§1--2 is the literal quadratic-boundary estimate for the actual semiprime source, and hence the common cross-response matrix. It is paper-level, using already specified R140 arithmetic inputs. Neither its rank obstruction nor the newly located external theorem closes the direct twin-prime signed residual.
