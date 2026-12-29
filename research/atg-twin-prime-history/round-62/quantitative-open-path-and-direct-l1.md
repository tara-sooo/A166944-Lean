# R62: open-path operator estimates and a direct quantitative ℓ¹ bootstrap

We use the actual internal occurrence count F=F_23 (or a fixed nonterminal mark with the same R56 zero bound and R55 actual moment input). Write w(p)=exp(−λF(p)), λ∈(0,λ0] with λ0 sufficiently small, and g(p)=w(p)/p. All multiplicative weights below are on the units of six; signed monoid weights use absolute values. As in R61, either a fixed hard-zero primitive-root witness fails to exist, which by external #029 and the R56 nonterminal zero upper gives actual twin count ≫X/log²X in every sufficiently large dyad, or all the finitely many required witnesses exist. Work in the latter case. No finite terminal hypothesis is imposed.

Fix 0<η<1, L_Y=log Y, d_Y=[log L_Y+(1−η)loglog L_Y]/L_Y, s_Y=1−d_Y. Let B_Y(p) be the actual high terminal logarithmic leaf mass as in R61 (pair is high iff larger endpoint exceeds Y). For any β_Y≥d_Y, set f_Y(p)=exp(−λF(p)−β_Y B_Y(p)), g_Y(p)=f_Y(p)p^{−s_Y}.

**Quantitative result.** There is a fixed C depending on the arithmetic inputs and η, such that for sufficiently small λ and large Y with

    log^(4) Y ≥ C log(1/λ)/λ,                         (1)

one has uniformly in β_Y≥d_Y

    ∑_{p>3}|g_Y(p)−g(p)| = O(λ²),
    ∑_{(n,6)=1}|f_Y(n)n^{−s_Y}−w(n)/n| = O(λ).       (2)

Here log^(k) denotes the k-fold iterated natural logarithm. In particular the R61 complete harmonic comparison can now be used with a genuine moving temperature, for example λ=K log^(5)Y/log^(4)Y with a sufficiently large fixed K. This is much slower than the scale d_Y and does not suffice to contradict the actual typical-prime lower or to supply new twins independently. We give both a quantitative finite-height tail and a sharper direct error induction which removes the need to transport a very large fixed height anchor.

## 1. Open-path push of the R60 trace estimate

Use Q=∏_{5≤p≤y}p, D=φ(Q), the same normalized reverse kernel P of R60 and full harmonic forward kernel M=T P^transpose. The hard-zero low set P0⊂{F=0}, the cost C(d)=∑_{p|d}F(p), auxiliary μ, ε, α, and the three classes of paths are fixed as in that proof. The R60 spectral theorem applies using just the actual witnesses, not a terminal sparsity assumption. We strengthen the proof to open sums.

For reverse paths of length n with a fixed initial unit state, class I (at least εn low-zero visits) costs O(exp(−c₁λn)) by the same greedily spaced two-step stopping argument. The bound was for each initial state, before summing its trace. Class II (total C≥α n) costs exp(−λαn) by the same substochastic cost tilt, again for each initial state. Constants are fixed in λ.

For class III, prescribe d_i,k_i for the full open path. At prime p active ν_p≥1 times, its first active source residue is determined by the fixed initial state via the preceding affine invertible updates and must equal 2. Each free reset after an activation except the last is determined uniquely by requiring the next active source residue 2 through the intervening affine invertible updates. The final reset can be any admissible unit with total probability at most one. Consequently this coordinate contributes ≤(p−1)^{−(ν_p−1)}, whereas the cyclic bound paid (p−1)^−ν_p. Inactive coordinates are deterministic. Thus the total cost over active primes differs from the old cyclic schedule bound by at most ∏_{active p}(p−1)≤D, independently of n. All row-survival factors and normalized harmonic k draws are unchanged; d=1 deletes k=1. The same fixed auxiliary μ tilt and entropy estimate of R60 yields class III mass ≤D exp(−c₀n) for each initial state, after decreasing c₀>0. This does not require the path to be closed.

There is also a useful reversed boundary count: for class III with **fixed final reverse state** and arbitrary initial state, the cyclic activation factor holds without any D loss. Indeed at each active coordinate p the prior initial residue is uniquely determined backwards from the first activation source 2; the final reset is uniquely determined backwards from the given final state; intermediate successive resets are unique as above. All ν_p free choices are therefore prescribed and contribute (p−1)^−ν_p. Inactive initial residues are uniquely recovered by inverting all the affine maps. This is a legitimate fixed-final-state count even though the harmonic draw probabilities were formulated in reverse order: for a fixed schedule they depend only on d_i, not on the free residues. Hence the class-III contribution to each column sum of P^n is ≤exp(−c₀n). In classes I–II we sum the fixed-initial estimates over at most D initial states. Writing C(M) and R(M) for maximum column and row sums, respectively, and taking c₂>0 smaller than c₁ and α, the orientation gives

    R(P^n) ≤ C exp(−c₂λn)+D exp(−c₀n),
    C(P^n) ≤ C D exp(−c₂λn)+exp(−c₀n).

The first is the fixed-initial estimate, the second is the fixed-final estimate. The latter is used for forward row sums below. In particular summing all entries of P^n and dividing by D gives O(exp(−c₂λn)+exp(−c₀n)), since each of I–II is summed as fixed-initial, and III as fixed-final.

Take y as in R60 with T=T_{λ,y}≤exp(c₃λ) for c₃>0 sufficiently small. Then for fixed positive constants c₄,c₅ and all n≥0,

    C(M^n) ≤ C exp(−c₄λn)+D exp(−c₅n),
    R(M^n) ≤ C D exp(−c₄λn)+C exp(−c₅n),
    D^{-1}∑_{u,b}(M^n)_{u,b} ≤ C exp(−c₄λn)+C exp(−c₅n).          (3)

All constants are independent of λ and y after the stated cutoff. The n=0 case can be included by increasing C. For instance a row contraction <1/8 occurs by n=O((1+log D)/λ), not by an iterate depending exponentially on the matrix dimension. The D factor in the first bound is consistent with R58's fixed-N maximum-column obstruction as y grows; it is not a dimension-uniform fixed-depth gap.

Under the R55 actual second-moment input (with its stated external dependencies), R60 already showed that one may take y=exp(C₀ log(1/λ)/λ), with fixed sufficiently large C₀, for this T bound and inclusion of the fixed witnesses. By PNT log Q≪y. The R59 actual harmonic normalization gives Z_λ:=∏_{p>3}(1−g(p))^{-1}≍1/λ and D₀:=∑_p g(p)=O(1+log(1/λ)). These estimates are on actual prime weights.

## 2. A Perron-adapted weight with only logarithmic modulus cost

Choose r′=exp(−c₄λ/2) between the slow rate of (3) and 1. Define the positive right supervector

    ψ = ∑_{n≥0} r′^{-n} M^n 1,     Ψ=max_{u∈U}ψ(u).

It satisfies ψ≥1 and Mψ=r′(ψ−1)≤r′ψ. The open forward-row bound in (3) gives Ψ≪D/λ; the average-coordinate bound in (3) gives D^{-1}∑ψ≪1/λ. In particular log Ψ≪log Q+log(1/λ)≪y+log(1/λ), without a Schur or Jordan dimension exponent. This is an explicit adapted norm, not the assumption that M contracts in maximum column norm in a fixed number of steps uniformly in y.

As a preliminary useful consequence, for the full unshifted g measure, define the weighted height tail A_j^ψ=∑_{H(p)>j}g(p)ψ(p̃ mod Q), once all primes of such heights exceed the numerical high cutoff P mentioned below. At exponent 1 the unrestricted full cofactor harmonic matrix converges, so a high root may simply follow a child of maximal actual height, even when there are other high children. This selected child has height exactly one less. For each last child and fixed signed cofactor the higher root is uniquely reconstructed. The exact recursion and distortion give

    A_j^ψ ≤ Λ r′ A_{j−1}^ψ ≤ (1−κλ) A_{j−1}^ψ

for j sufficiently large that all participating roots/children exceed P, where Λ≤1+O(1/P) and κ>0 is fixed if P≫1/λ. No quadratic multi-high error is needed for this tail at exponent one: we use the full convergent matrix, not a finite-height matrix. Since every nonterminal child is at most one third of its parent (D(p)/5≤(p+2)/5<p/3 for p>3), H(p)≪log p. Thus j₀=O(log P) suffices to put all p≤P below height j₀. Starting with A_{j₀}^ψ≤ΨD₀ yields explicit exponential height suppression thereafter. This eliminates an unspecified cutoff for the harmonic full-height tail.

## 3. Direct error induction, including the marked repeat correction

We now avoid even a chosen large finite-height anchor. Take P≥max(y+3,C/λ,C Ψ Z_λ/λ) with C sufficiently large, e.g. the ceiling of that maximum. Thus log P≪y+log(1/λ). Require Y>P+2, as will hold in (1). The full stopped history of a prime p≤P has terminal leaves and their partners ≤P+2, so B_Y(p)=0 and f_Y(p)=w(p) on this fixed numerical low range. Define

    e(p)=|g_Y(p)−g(p)|,
    L₀=∑_{3<p≤P} e(p) ≤ D₀(e^{d_Y log P}−1),
    E_h=∑_{p>P,H(p)≤h} ψ(p̃ mod Q)e(p).

All p>P are unit residues. At height zero terminal primes have w(p)=1, and R61's Brun calculation gives their total absolute tilted error

    E₀^term=∑_{p∈E}|f_Y(p)p^{−s_Y}−1/p| ≪_η (log log Y)^−η.       (4)

This is uniform in β_Y≥d_Y; high terminal p>Y−2 have tilted weights ≤1/p and low terminal error is the log-height integral in R61. Fixed finite-height sums exist, because the terminal tilted sum converges and the recurrence gives Euler-product finiteness inductively. All local parameters g,g_Y are bounded by 5^−.9 for sufficiently large Y.

At a nonterminal p the actual weights have the *same* local multiplier θ(p)=exp(−λ1_{p=t}); explicitly

    g_Y(p)=θ(p)(D(p)/p)^{s_Y}∏_{q|D(p), with multiplicity} g_Y(q),
    g(p)=θ(p)(D(p)/p)∏_{q|D(p), with multiplicity} g(q).

For p>P write Λ=1+O(1/P). Expanding the product at the limiting child values g(q) gives first-order terms ∑_occurrences e(q)g(a), where a=D(p)/q, and higher terms with ≥2 occurrences replaced by e. The absolute signed-distortion remainder contributes to the weighted sum over p>P at most C Ψ d_Y: indeed |(D/p)^{s_Y}−D/p|≪d_Y/p, the limiting product is ≤1/D(p), and ∑_p 1/(pD(p))<∞. The first and higher terms have the harmless factor Λ, and θ≤1 can be dropped. Crucially D maps actual same-sign roots injectively, or equivalently the full signed relation b=2−ãq̃ reconstructs the root uniquely from a designated child and signed cofactor.

**First-order high child.** For q>P the part with multiplicity factor one is bounded by e(q)Λ (Mψ)(q̃)≤Λ r′ ψ(q̃)e(q), restricting child heights to ≤h−1 and dropping other conditions. If q also divides the cofactor a, its selected occurrence can be counted v_q(a)+1 times in the product derivative. The extra v_q(a) part is not ignored: summing all such cofactors and discarding primality/residue constraints gives

    ∑_a v_q(a) g(a)=Z_λ g(q)/(1−g(q))≪ Z_λ/q.

Thus its weighted contribution is ≤C Ψ Z_λ e(q)/q≪λ ψ(q̃)e(q) with suitably large P. Choose P's constant so the total first-order high coefficient is ≤1−κλ with fixed κ>0. This is why the cutoff P includes ΨZ_λ/λ. No independence of repeated physical children is assumed.

**First-order low child.** For q≤P there is no need to impose a unit residue or use ψ(q̃). The total cofactor mass with all v_q(a)+1 choices is Z_λ/(1−g(q))≪Z_λ, so these terms contribute at most C Ψ Z_λ L₀.

**Higher terms.** Let the permitted child primes be those of height ≤h−1. For their nonnegative errors e, suppose ∑ e≤1/10 (will follow by induction). The sum over their monoid of all terms with at least two error occurrences is bounded by the second Taylor remainder of

    J(z)=∏_{H(q)≤h−1}(1−g(q)−z e(q))^{-1},  0≤z≤1.

Here J(0)≤Z_λ, J(z)≪Z_λ because ∑ e≤1/10 and local g+e≤.3, and J''(z)≤C Z_λ(∑ e)^2 by differentiating its logarithm. The estimate follows first for finite prime sets, then by positive monotone expansion; it counts repeated q occurrences with their actual binomial coefficients. All monoid rounding/reconstruction constraints dropped are upper bounds, since the actual p↦D(p) is injective. After including Ψ the higher-term contribution is ≤C Ψ Z_λ(E_{h−1}+L₀)^2.

Putting the terminal base, distortion, and these three upper bounds together, for h≥1 we obtain the genuine high-error recurrence

    E_h ≤ (1−κλ) E_{h−1} + C Ψ [ E₀^term+d_Y+Z_λ L₀ ]
                             + C Ψ Z_λ (E_{h−1}+L₀)^2.           (5)

The sum here includes all roots of height ≤h, without repeatedly adding earlier errors separately: the expansion is applied once to each actual nonterminal p in that set and the child pool is height ≤h−1, while the terminal contribution is counted once. This is a direct error induction for shifted actual weights, rather than multiplicative growth of the error through a large initial height.

Choose ε_λ=c λ/(Ψ Z_λ) for a sufficiently small fixed c>0. Require

    E₀^term+d_Y+Z_λ L₀ ≤ c′ λ²/(Ψ² Z_λ)                         (6)

with c′ sufficiently small in terms of c,κ,C. This ensures L₀≤ε_λ/10, E_0≤Ψ E₀^term≤ε_λ, and (5) gives E_h≤ε_λ whenever E_{h−1}≤ε_λ: the forcing and quadratic terms each cost at most a fixed fraction of κλ ε_λ. The prerequisite ∑ e≤1/10 holds since ψ≥1 and L₀+ε_λ is small. This establishes the uniform induction for every h. Every prime has finite stopped height, so monotone convergence yields

    ∑_p e(p) ≤ L₀+ε_λ ≪ λ/(Ψ Z_λ) ≪ λ².                          (7)

The standard multiplicative ℓ¹ comparison of R61 then gives whole-integer error ≪Z_λ∑e≪λ/Ψ≪λ. This proves (2) when (6) holds.

## 4. Explicit moving range and its actual limitation

By (3), log Ψ≪y+log(1/λ), and log P has the same bound. By (4) the terminal error in (6) is bounded uniformly by C_η exp(−η log^(3)Y). Also if d_Y log P≤1 then L₀≤C D₀ d_Y log P. Hence it suffices to have log^(3)Y≥C_η′ (y+log(1/λ)) for a sufficiently large fixed C_η′: the terminal error is then exponentially smaller than the RHS of (6), whereas d_Y=O(loglog Y/log Y) and d_Y log P are smaller still. In particular Y>P+2. With the explicit y=exp(C₀ log(1/λ)/λ) this is ensured by (1) with a suitably large C. For λ=K log^(5)Y/log^(4)Y, log(1/λ)/λ∼log^(4)Y/K as Y→∞, so sufficiently large K indeed suffices. All choices other than λ,Y, the specified matrices and numerical cutoffs are fixed. The preceding proof uses no implied finite-height continuity constant varying unquantifiably with λ.

The regime is nevertheless extremely far from the desired λ∼d_Y. The independent R61 actual lower/arith onset analysis shows already that, even for fixed slack C above D₀(λ), the necessary onset log Y is at least of order log(1/λ)/λ, with a stronger constant depending on that slack; for vanishing slack one needs d_Y/λ→0. Our sufficient log^(4)Y requirement is vastly larger. The remaining cost arises from the true open-path initial/final residue prefactors and the maximal adapted coordinate Ψ in the nonlinear physical error bound, not from an unspecified full-height tail. The average ψ norm in Section 2 is O(1/λ), but no relative distribution result for the actual error measure on those residues was used or proved that would justify replacing its maximum by that average in the higher-term estimate. This distinction is essential. The actual ℓ¹ comparison (2) is now genuinely quantitative with a moving λ, but implies no independent positive supply of a low-history near-full-scale prime cohort and no new proof of twin-prime infinitude.

## 5. Normalization itself requires a large modulus

There is an actual-prime limitation on shrinking the selected squarefree modulus while retaining the small residual tail used above. It does not assume that the modulus is a primorial. Suppose finite squarefree Q_λ has residual normalization

    log T_{λ,Q_λ}=∑_{p>3,p∤Q_λ} −log(1−w_λ(p)/p)≤Cλ

for some fixed C as λ→0. Then under the R55 actual second-moment input with slope c_t>0,

    liminf_{λ→0} λ log log Q_λ / log(1/λ) ≥ 1/c_t.              (8)

Indeed fix 0<a<1, write H=log(1/λ) and U=aH/(c_t λ). Consider the log-height band U≤log p≤U+1/λ. On actual dyads in this band, all but o(1) of the prime population have |F(p)−c_t log p|≤(log p)/H², by the second-moment Chebyshev bound O(H⁵/U); hence on them w_λ(p)=(1+o(1))p^{−c_tλ}, uniformly here since λ log p=O(H). Ordinary prime dyadic counting supplies total weighted reciprocal mass ≫λ^a/H in this band. The omitted prime weight is at most log T_{λ,Q_λ}≤Cλ=o(λ^a/H), so primes included in Q_λ carry ≫λ^a/H of this band mass. Each weighs at most e^−U (as w_λ≤1) and has log p≥U. Thus log Q_λ≫U e^U λ^a/H, giving λ log log Q_λ/H≥a/c_t+o(1). Let a increase to one to prove (8). In particular the logarithm of a modulus that makes its residual tail O(λ) cannot be polynomial in 1/λ; an exponentially large-in-log(1/λ)/λ logarithmic modulus is intrinsic to this normalization requirement, not merely a choice to include too many small primes. This does not rule out a different unnormalized operator method which can afford a larger residual tail, nor does it prove that the maximal-coordinate cost of the present direct error norm is unavoidable.
