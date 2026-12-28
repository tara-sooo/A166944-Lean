# R28: exact proxy Mellin bounds and short paths of the actual masked core

This note supplements R27's divisor-mask coboundary. The original arithmetic weights, proxies and four-polynomial comparison are those of [OpenAI #011, §§3, 7](https://github.com/openai/math/tree/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections) (`03-shifted.tex`, `07-extraction.tex`). In §1 we **assume Dirichlet GRH**; this may be taken from the project's separately identified external Dedekind-ERH input if that theorem is granted. No new zero-free theorem or masked Type II theorem is claimed. The finite incidence result in §2 is unconditional.

## 1. Actual prime and rough proxies at polynomial Mellin heights

Let L=log x, W=exp(sqrt L), U in [x^b,x^B] with fixed b>0, B, and fix ε>0 small. Uniformly for characters χ modulo q≤x^C (including imprimitive), |t|≤x^C, intervals I in [U,2U], and any of

```
J(m) = 1_{m prime},  1_{P^-(m)>W},  1_{P^-(m)>x^γ},
```

with fixed γ>0 in the last test, Dirichlet GRH implies

\[
 \left|\sum_{m\in I} J(m)\chi(m)m^{it}\right|
 \ll_{\epsilon,b,B,C,\gamma} L^{O(1)}
       \left(U^{1/2+\epsilon}+1_{\chi\text{ principal}}\frac{U}{1+|t|}\right).       \tag{1}
\]

The character value is zero at nonunits. The implied constants, including the L exponent, are independent of q,t,I. This is a statement about the exact integer indicators, not truncated sieve polynomials. Consequently the actual proxies `B_I=c_I(cell)1_{P^->W}` and their discrepancies α=I−B_I, with the original fixed log-power precision S, obey the reciprocal version of (1), with U^{-1/2+ε} replacing U^{1/2+ε} and log powers depending on S. We now prove the assertion.

**GRH prime sums, including the time parameter.** The usual local partial-fraction formula for L'/L and zero count in a unit interval give a bound O_δ(log²(q(2+|v|))) for L'/L at Re(s)≥1/2+δ, after subtracting the pole term for the principal character. This follows on GRH since every nontrivial zero is at distance ≥δ from this half-plane; the imprimitive Euler factors add at most O_δ(log q). Applying truncated Perron to −L'/L(s−it) at a half-integer endpoint y and moving to Re(s)=1/2+δ gives, for y≥2,

\[
 \sum_{p\le y}\chi(p)(\log p)p^{it}
  =1_{\chi\text{ principal}}\frac{y^{1+it}}{1+it}
   +O_\delta\left(y^{1/2+\delta}\log^{C_0}(q(y+|t|+2))\right).        \tag{2}
\]

In this Perron calculation choose truncation height greater than (y+q+|t|+2)^3. The coefficients Λ(n)χ(n)n^{it} are bounded by log n; the half-integer endpoint avoids the rounding singularity. The vertical integral pays just a logarithm in height, the horizontal integrals the height denominator; only the pole at 1+it is crossed. Prime powers of exponent ≥2 cost O(√y log² y), and rounding y to a half-integer costs O(log y) in the main term and at most one coefficient. This proves (2) uniformly, also for y larger or smaller than |t|. We use δ<ε, so integration of the error against y^{-1/2−ε-1} is convergent. Partial summation proves (1) for the prime indicator, including its principal main integral. It is important here not to apply partial summation in the *time* variable to an untwisted GRH estimate, which would lose a factor |t|.

**Exact W-rough integers.** Set

\[
 F_W(s,\chi)=L(s,\chi)\prod_{p\le W}(1-\chi(p)p^{-s}).
\]

For Re(s)>1 this is the Dirichlet series of the actual W-rough indicator twisted by χ. On GRH, for nonprincipal χ and σ=Re(s)≥σ_0=1/2+ε, in polynomial conductor and height ranges, its logarithm satisfies

\[
 \log F_W(s,\chi)
 =\sum_{p>W}\sum_{a\ge1}\frac{\chi(p)^a}{a p^{as}}
 =O_\epsilon(W^{-\epsilon/2}L^{C_0}+W^{-2\epsilon})=o(1).             \tag{3}
\]

For the first-prime-power term use (2) with δ=ε/2 and partial summation against the real decay y^{-σ}/log y; the remaining powers converge absolutely. The estimate extends analytically from Re(s)>1 by the locally uniform convergence in Re(s)>1/2+δ. In particular no estimate on a truncated sieve residual is needed, nor an extra Lindelöf assumption. Truncated Perron for F_W(s−it,χ), shifting to σ_0, with initial abscissa c=1+1/log U and polynomial height larger than (2U+q+|t|+2)^4, now proves (1) for nonprincipal χ. The coefficients are bounded by one. On the new contour the Dirichlet series is bounded uniformly; the usual 1/s factor costs O(L). The same argument applies to any half-integer endpoint in the stated interval.

For principal χ the corresponding logarithm, on σ≥σ_0 and |Im s|≥1, is

\[
 \log F_W(s,\chi)=J_W(s)+O_\epsilon(W^{-\epsilon/2}L^{C_0}+LW^{-\sigma_0}),
 \quad J_W(s)=\int_W^\infty\frac{u^{-s}}{\log u}\,du,                \tag{4}
\]

where J_W is continued from σ>1 separately in the upper and lower half-planes. Indeed subtract the main term of (2) before partial summation; the resulting tail error converges on σ≥σ_0. The extra displayed error allows omission of p|q. For s=σ+iv, v≠0, logarithmic coordinates and rotation of the increment in log u to −i sign(v) times the positive real axis yield

\[
 |J_W(s)|\le \frac{W^{1-\sigma}}{|v|\log W}.                        \tag{5}
\]

The rotation is first justified for σ>1 by decay in the intervening quadrant and then by analytic continuation; the denominator log W−i sign(v)r has modulus ≥log W, and the rotated exponential decays as e^{−|v|r}. This provides the required upper bound on the continued series independently of the branch of the logarithm.

**Exact polynomial roughness.** Put y=x^γ and K=floor(log(2U)/log y). If y>2U the indicator is zero; otherwise K is bounded. For a partition of k denote by c_a its number of parts a, and define P_a(s)=sum_{y<p≤2U}χ(p)^a p^{-as}. The finite Dirichlet polynomial

\[
 F_\gamma(s,\chi)=\sum_{0\le k\le K}\ 
     \sum_{\sum_a a c_a=k}\prod_{a\ge1}
          \frac{P_a(s)^{c_a}}{a^{c_a}c_a!}                           \tag{6}
\]

has exactly the coefficients χ(m)1_{P^-(m)>y} for m≤2U. This is the standard cycle-index identity for the action of permutations on ordered prime k-tuples; equivalently expand ∏_{y<p≤2U}(1−zχ(p)p^{-s})^{-1} in the formal degree variable z and keep degrees ≤K. Thus repeated primes are counted exactly, including those where χ^a becomes principal. For a≥2 and σ≥σ_0 the sums P_a are absolutely bounded by constants depending on ε,K, regardless of the character. For a=1 and nonprincipal χ, (2) gives |P_1|≪_ε y^{-ε/2}L^{C_0}. For principal χ and |Im s|≥1, its main integral on [y,2U] is bounded by O(U^{1−σ}/|Im s|) on σ_0≤σ≤c; integrate in log p once by parts. The error is the same power-small error. Therefore (6) is bounded uniformly by a fixed log power in the following contour argument. This yields the square-root estimate, rather than losing x^{-γ/2} from selecting only one prime slot.

**Principal characters for both rough tests.** In Perron for F_W(s−it,χ) or F_γ(s−it,χ), use the contour s=σ(v)+iv, where

\[
 \sigma(v)=\max\left(\sigma_0,1+\frac{1-\log(1+|v-t|)}{\log U}\right),
 \qquad -T\le v\le T .                                             \tag{7}
\]

It stays at or to the right of σ_0 and at or to the left of c; on |v−t|≤1 it stays strictly to the right of 1, so never crosses the principal pole at 1+it. There F_W or F_γ is bounded by ζ(σ(v))≪L, since all coefficients on the real majorant are at most one. For |v−t|≥1 we have U^{1−σ(v)}≪1+|v−t|. The same is true with W in place of U for large x, since W<U. Thus (4),(5) bound F_W by a constant, and (6) bounds F_γ by a fixed log power along the entire contour. Its piecewise differentiable arc length is O(dv); horizontal connectors at ±T are negligible. Since U^{σ(v)}≪U^{σ_0}+U/(1+|v−t|), the Perron integral is bounded by a fixed log power times

\[
 U^{\sigma_0}\log T + U\int_{-T}^T\frac{dv}{(1+|v|)(1+|v-t|)}
 \ll L^{O(1)}\left(U^{\sigma_0}+\frac{U}{1+|t|}\right).
\]

The last bound follows by splitting at the two points where one denominator is at most half the other and using harmonic integration. This proves the principal part of (1) for the exact indicators, without requiring a truncated sieve, and finishes (1). The reciprocal versions follow by partial summation with weight 1/m. Multiplying a cell by its constant c_I∈[0,1], and summing the at most L^{O_S(1)} cells, establishes the proxy assertion.

**Conditional relative low-height mean square.** At |t|≤L^B and principal product character, the full-cell equalities in #011's proxy definition imply arbitrary log discrepancy, provided S is chosen sufficiently large after B and the desired accuracy. The two partial end cells have length O(U L^{-S}); across a full cell the variation in m^{−1+it} is O(L^{B-S}/U). Excluding nonunits at any polynomial q removes at most O(U L/W+L) terms because the sequence is W-rough. Hence the principal-character discrepancy survives at polynomial q. For any fixed small twist χ_0 there is at most one χ modulo Q making χχ_0 principal on the common unit group. The injectivity follows from surjectivity of the reduction of unit groups from the common modulus. Combining with (1) gives, for any A and Q≤U^{1−3ε},

\[
 \frac1{\varphi(Q)}\sum_{\chi\bmod Q}
 \left|\sum_{m\in I}\alpha_m\chi(m)\chi_0(m)m^{-1+it}\right|^2
 \ll_A Q^{-1}L^{-A}.                                                \tag{8}
\]

The power term before comparison is U^{-1+2ε} times a fixed log power. This applies to **both** the prime proxy and polynomial roughness proxy, improving the R27 prime-only short-sieve argument. For the coboundary's square map the principal multiplicity may be 2^{ω(d)}, as already audited in R27.

## 2. Unconditional distinct-position moments for the same actual m divisors

In the lifted graph of R27 let k=dr, d odd and squarefree, (d,6)=1, r nonzero of log-power size, Q=2|k|d, and Φ(v)=v^{-3} mod Q_d, 1 mod Q', as in the exact coboundary. Fix a physical position interval [X_0,2X_0], X_0=xD·x^{o(1)} for d~D, and fixed j≥1. Any bounded number of graph steps has positions n_i=n+k a_i with a_0=0 and |a_i|≤A_0=exp(O_J(H L^{0.47})), where H=log L. In particular 2A_0<W for large x. Require these j+1 positions to be pairwise distinct and d-units, and **actual** m_i∈[U,2U] dividing (n_i)_* with P^-(m_i)>W, (m_i,k)=1. Impose the common label equality m_iΦ(n_i)=m_0Φ(n_0) mod Q. (At shared-dilation lifts, Φ of the common shared factor cancels exactly in this equality.)

Every pair of distinct-position m_i,m_h is coprime: a common prime would divide k(a_i−a_h); it divides neither k nor the nonzero integer of absolute value below W. For fixed offsets a_i and v=n mod d a unit, the ratio of Φ at n_i and n_0 depends only on v. At d-prime powers the expansion is 1−3k a_i/v, while at Q' it is 1. Thus m_i for i>0 is restricted to exactly one residue class modulo Q, determined by m_0 and v. There are O(U) choices for m_0, O(1+U/Q) for each m_i, and at most d choices of v. Each viable tuple prescribes one CRT class of n modulo d∏m_i: use n≡−k a_i mod m_i and n≡v mod d. In an interval of length X_0 it has at most 1+X_0/(d∏m_i) elements. Consequently the total number for fixed offsets is

\[
 \ll_j dU(1+U/Q)^j\left(1+\frac{X_0}{dU^{j+1}}\right)
 \ll_j X_0(1/Q+1/U)^j\left(1+\frac{dU^{j+1}}{X_0}\right).          \tag{9}
\]

The rounding term is explicit. If U=x^b, D=x^θ with fixed 2θ<b<1/(j+1), the sum over all such offsets costs x^{o(1)}. For actual core contributions, the further choices of prime-slot decompositions and fixed marked lists, bounded coefficient weights and divisor factors per vertex are all x^{o(1)} (W-rough divisors have at most O(√L) prime-factor multiplicity; each group has O(L) available labels and O(H) groups). Therefore the absolute weighted number of these common-label paths is

\[
                   \ll_j X_0 Q^{-j}x^{o(1)}.                        \tag{10}
\]

For j=2 this makes the two distinct-neighbor configurations at a fixed labeled middle vertex power-sparse relative to the one-edge natural scale X_0/Q. This is specific to the actual m-divisors and does not follow from the generic graph theorem. It does not count walks revisiting positions or different labels at the *same* position, nor does it imply any cancellation of the signed weights on single isolated edges. In particular it is not valid to use the rarity of multi-edge paths as an arbitrary log saving on all single-edge contributions.

## 3. Specific benefit, and remaining boundary, in the actual comparison

In #011 §3 the exceptional time set for the small marked prime polynomial is covered by Y^{o(1)} unit intervals, and a collapsed polynomial of length >Y^{0.6}, with squared reciprocal coefficients ≪L^C/length, has sparse supremum-square sum ≪L^C there by the printed Gram argument. For the R27 separated four-polynomial piece at Y=xD·x^{o(1)}, it is permissible to remove the m-polynomial as well as the designated ordinary prime polynomial if U≤x^{0.3}: the remaining lengths Y/(P_s U) and Y/(P_s P') are >Y^{0.6}, respectively (P_s subpower, P'≤x^η, η<1/4).

On a rational center with character η_0, the displayed coboundary's twists on m and on the designated ordinary prime are η_0χ_d^{−2}χ_{Q'} and η_0χ_d^{−3}, respectively, or their conjugates. On the common unit group both can be principal only when χ and η_0 themselves are principal. For all other terms, removing the nonprincipal factor and applying (1) to it gives the following bound on the normalized exceptional-time integral of the four-polynomial product, up to a fixed log power:

\[
                   U^{-1+2\epsilon}+(P')^{-1+2\epsilon}.            \tag{11}
\]

This is a genuine power estimate for the actual proxy sequences, not a generic independent endpoint norm. Even a fixed polynomial number of arc/character losses can be paid by choosing θ sufficiently small depending on b and the fixed lower exponent τ of P'. For the doubly principal term one has the original normalized coefficient 1/φ(Q); its exceptional large-time integral is controlled by the principal damping in (1), choosing a large fixed log threshold, and its low-time part by the cell discrepancy above. Rational centers have denominators dividing |k|s, s of log-power size. The endpoints here are d-units, so a residual gcd used to strip the center is coprime to d and has log-power size. The principal rational coefficient after stripping, μ(q')/φ(q'), is at most a log power times 1/φ(q_arc). Summing its squares over the centers of denominators q_arc dividing |k|s costs at most a log power: use sum_{q_arc|ks}1/φ(q_arc)≪L^C. These observations explain why the principal exceptional terms do not require an extra power in the conductor budget.

The claims in this paragraph concern the retained separated four-polynomial piece and its **exceptional times**. They do not justify using the entire old major-arc estimate at a power-level accuracy: the discarded group-square and overlap errors have in the source only subpower savings and the ordinary Fourier-tail error only arbitrary log savings. Those terms need relative estimates (e.g. short actual divisor conditions are within reach of (9), but no general relative error lemma is asserted here). More importantly on the complement of the exceptional time set the small prime factor is merely log-small; ordinary mean squares after dropping one or two polynomial-length factors can leave the scale 1/H_free with H_free=x^{o(1)}, too large compared with Q^{-1}. Neither (1) nor (10) controls that remaining signed integral, the minor arcs, or the actual generic residual pairing at the required relative conductor scale. In particular no masked Type II transfer, polynomial second-neighbor roughness, or twin-prime lower bound has been established.
