# R61: general nonnegative hereditary charges and a moving terminal cutoff

This extends R60's small-temperature operator theorem from the integer internal-label count to arbitrary hereditary nonnegative charges. It also gives a uniformly moving terminal-compensation estimate with a real exponent shift of order log log Y/log Y. The latter concerns actual prime roots and actual terminal leaves, not an auxiliary independent history model.

## 1. General weighted family

Let f be a fixed completely multiplicative function on the positive units of six, 0≤f≤1, f(1)=1, and assume f(p)≤f(D(p)) for every actual nonterminal prime p>3. Define h(p)=−log f(p)∈[0,∞], with h=∞ when f=0, and extend additively, allowing ∞. Thus h(p)≥h(D(p)) on nonterminals. Assume f(t)<1 for some fixed prime t>3 and, for actual terminal set E, that ∑_{p∈E}f(p)p^{-s0}<∞ for some s0<1. These are the assumptions of R60's general weighted terminal-pressure theorem. They imply that each fixed λ>0 has a power-sparse weighted terminal boundary for w_λ=f^λ: for 0<λ<1 use Hölder at exponent 1−d, with 0<d<λ(1−s0), since

f(p)^λ p^{-1+d}=(f(p)p^{-s0})^λ p^{-1+d+λs0}.

The remaining Hölder factor raises p to the exponent −(1−d−λs0)/(1−λ)<−1. For λ≥1 use monotonicity. The elementary randomized upper sieve of the R60 general theorem gives ∑_p f(p)/p<∞ and ∑_{Y<p≤2Y}f(p)≪_f Y/log²Y. More generally it gives the same finiteness for every fixed λ>0: the fixed two reduced classes q≡e mod6, q≡2e mod t have reciprocal density 1/(t−1), and deleting the terminal exceptions loses only a finite reciprocal sum by the ordinary twin upper sieve. On their nonterminal members f(q)^λ≤f(t)^λ<1. The two-stage sieve of R59 then applies. None of this harmonic finiteness uses the power-sparse weighted terminal hypothesis.

**Theorem 1.** There is c_*>0 independent of λ∈(0,1] such that for y sufficiently large depending on λ, the normalized reverse kernel P_{λ,y} satisfies ρ(P_{λ,y})≤exp(−c_*λ). For suitable such y the actual weighted forward kernel satisfies ρ(M_{λ,y})≤exp(−c_*λ/2). This gives a uniform operator gap, not a uniform choice of a height-bootstrap exponent shift.

## 2. Fixed small-charge set and primitive witnesses

Choose fixed 0<c<h(t) (when h(t)=∞ choose any finite c>0). Let B={p>3 prime:h(p)<c}. Since f(p)>e^{−c} on B, the preceding upper/counting statements imply ∑_{p∈B}1/p<∞ and B(Y,2Y]≪Y/log²Y. Every nonterminal p in B has all prime factors of D(p) in B, by h(p)≥h(D(p)) and nonnegativity. Thus the R56 m=1 largest-child argument applies literally to B: its reciprocal tail and ordinary monoid bounds follow from B(Y,2Y]≪Y/log²Y as in R56; the three-form upper for a short-cofactor terminal-child branch uses the primality of the terminal partner (even if the partner is not in B), and the nonterminal-child branch uses the second-neighbor exclusion outside B. The long-cofactor moment estimate and Rankin all-small deletion do not require exact equality of charges. Hence nonterminal members of B in (Y,2Y] number O(Y/log³Y). The terminal part of B is power-sparse, since f(p)>e^−c there and the assumed terminal weighted sum is finite. Consequently all of B has the dyadic bound O(Y/log³Y).

By the same external OpenAI/math primitive-root theorem #029 as R58 (source blob d3ed0c86e7524058a601145a4863acdb89d576e7, theorem labels thm:primitive-root and thm:main; no independent Lean replay), for each fixed p∈B the signed p̃=e(p)p is primitive at ≫_p Y/log²Y primes in large dyads. These cannot all belong to B; choose a fixed omitted ℓ_p∉B, so h(ℓ_p)≥c. No uniform witness height is needed.

## 3. Generalized three-class trace proof

Use the exact signed reverse kernel of R59/R60 on all units modulo Q_y=∏_{5≤p≤y}p. The residual tail T_{λ,y}=∏_{p>y}(1−w_λ(p)/p)^−1→1; at source b, d=(2−b,Q_y), its initial survival factor is

r_λ(d)=∏_{p|d} w_λ(p)(p−1)/(p−w_λ(p))≤exp(−λC(d)),   C(d)=∑_{p|d}h(p).

A d with infinite cost has exactly zero row. All normalized residual k draws with nonzero mass have finite charge. If d is finite-cost, k is drawn with weight w_λ(k)/(|k|W_λ(d)), W_λ(d)=T_{λ,y}∏_{p|d}(1−w_λ(p)/p)^−1; the free unit residues at p|d are uniform. This is the literal R59 sampler, with deletion a=1.

Choose a fixed finite P0=B∩[5,Y0] with ∏_{p∈B\P0}(1+1/(p−1))−1<1/10. Take y to contain its finitely many witnesses and T_{λ,y}≤2, 1−1/T_{λ,y}<1/4. At a low visit d∩P0≠∅, if d contains any p∉B then immediate death has probability ≥1−exp(−λc). Otherwise all d's prime factors belong to B, W_λ(d)≤2∏_{p∈B}(1−1/p)^−1. If r_λ(d)<1/2 then immediate death suffices. Else select p∈P0 dividing d, ℓ_p∉d, and k=p̃^j, 0≤j≤ℓ_p−2, forcing the next state to be 2 modulo ℓ_p. This draw, including initial survival, has probability bounded below by a fixed positive constant since w_λ(p)^j≥exp(−jc) for λ≤1. The next row dies with probability ≥1−exp(−λc). Thus the two-step killing probability has a lower bound κλ with κ>0 independent of λ.

Apply the three-class trace decomposition of R60: (i) ≥εn low visits pay (1−κλ) at greedily disjoint two-step stops; (ii) total C(d_i)≥αn pays exp(−λαn) by the sub-Markov tilt e^{λC(d)}P on finite-cost rows (define it identically zero on infinite-cost rows); (iii) <εn low visits and total C(d_i)<αn use a fixed artificial additional tilt exp(−μ C(d_i)). The round-58 cyclic activation accounting gives the exact per-step factor ∏_{p|d_i}w_λ(p)/(p−w_λ(p)), except d_i=1 gives 1−1/T_{λ,y} after deletion of k=1. The additional tilt bounds every nonempty per-step factor by ∏_{p|d_i}e^{−μh(p)}/(p−1). For fixed μ≥1 those prime terms have convergent sum; as μ→∞ only the hard zero set {h=0}⊂B survives, by dominated convergence using ∑ f(p)/p. Choosing fixed μ sufficiently large, the sum over nonempty d avoiding P0 is <1/4 by the choice of P0. With d=1 its total is <1/2, and the unrestricted tilted per-step sum is a fixed finite C_μ. Choose ε small so the binomial entropy estimate on (iii) costs exp(−c0 n), then α small with μα<c0/2 to remove the extra tilt. This proves tr(P_{λ,y}^n)≪Q_y exp(−c_*λ n) and then the asserted gap by the same fixed-Q Perron trace limit. Since T_{λ,y}→1 at fixed λ, choose y to pay its normalization. The fixed-temperature height bootstrap applies as in R59–60; no numerical λ-uniform exponent or identification of the optimal slope follows.

## 4. Moving compensated terminal cutoff, without terminal sparsity

Return now to the fixed actual internal label t=23 (or another nonterminal mark with R56's hard-zero estimate), F=F_t, and w(p)=e^{−λF(p)} for any fixed λ>0. Let B_Y(p) denote the true logarithmic mass of high terminal leaves in the stopped history: a terminal pair is either included or excluded together; for definiteness the pair is high if its larger member exceeds Y, and a high leaf q contributes log q with all its actual multiplicities. Put, with β_Y≥0 to be specified (in particular the minimal moving choice β_Y=d_Y below),

f_Y(p)=exp(−λF(p)−β_Y B_Y(p))

and extend completely multiplicatively on the units. For every nonterminal p, f_Y(p)≤f_Y(D(p)), and f_Y≤w pointwise. For every fixed p, f_Y(p) is exactly w(p) for all sufficiently large Y, since its actual history is finite (even when the coefficient β_Y is allowed to vary). On E the low-pair weights are one, the high-pair weights are p^{−β_Y}. Recall the classical unconditional Brun upper #E∩(X,2X]≪X/log²X, and R56's O(X/log³X) for *nonterminal* F=0 primes.

There is the following dichotomy; it has no finite/power-sparse E hypothesis.

* Either the actual twin count in (X,2X] is ≫X/log²X for every sufficiently large X;
* Or, for each fixed λ>0 and fixed 0<η<1, set L_Y=log Y and

    d_Y=[log L_Y+(1−η)log log L_Y]/L_Y.

    Then for all sufficiently large Y, uniformly over β_Y≥d_Y,

    ∑_{p>3} f_Y(p)p^{−1+d_Y} ≪_{λ,η}1,
    ∑_{n≤X,(n,6)=1}f_Y(n) ≪_{λ,η} X^{1−d_Y}.

In fact at the minimal penalty β_Y=d_Y (and uniformly for all larger penalties) the complete prime Dirichlet mass converges in ℓ¹ to w(p)/p, and the complete unit-integer mass converges in ℓ¹ to w(n)/n, as proved below.

In particular the high-terminal penalty can tend to zero at the minimal value β_Y=d_Y. By monotonicity in the penalty it suffices to prove the result with β_Y=d_Y.

The same is true with d_Y=log L_Y/L_Y alone, or a smaller positive shift tending to zero. The implied constants and required threshold Y may depend on the actual fixed weights and on the fixed arithmetic inputs, but not on the moving cutoff Y after its threshold.

**Fixed matrix despite unknown terminal mass.** The hard-zero set Z={F=0} has finite prime reciprocal sum unconditionally (R56). For each member p of a fixed finite low subset P0⊂Z used in R60, seek a primitive-root witness ℓ_p∉Z. If for some such p none exists, #029's lower ≫_p X/log²X on primitive-root primes and the nonterminal hard-zero upper O(X/log³X) force ≫X/log²X actual terminal primes in every sufficiently large dyad. Since lower and upper endpoints differ by 2, the first alternative follows with at most O(1) boundary discrepancy. Otherwise choose these finitely many witnesses. R60's trace proof for the *uncompensated* w uses terminal sparsity only to obtain its omitted witnesses; now they are available directly, so at the fixed λ the uncompensated harmonic forward matrix M_{w,1,Q} has ρ<1 for some fixed Q. This and ∑_p w(p)/p<∞ are unconditional-on-E-size under the second case. All f_Y matrices at exponent 1 are dominated entrywise by it. The critical point is not to choose a fresh matrix, iterate, or initial height as Y grows.

**Height-zero convergence with moving exponent.** For terminal p, w(p)=1. Let s_Y=1−d_Y. On the low terminal pairs p≤Y, f_Y(p)=1. We claim

    ∑_{p∈E, p≤Y} (p^{d_Y}−1)/p=o(1).

Indeed log-height u dyads have E reciprocal mass O((1+u)^−2) by the ordinary Brun bound. Up to fixed endpoint/cell factors the sum is bounded by ∫_1^{L_Y+O(1)}(e^{d_Y u}−1)/u² du; finitely small p contribute O(d_Y). For u≤1/d_Y this integral is O(d_Y log(1/d_Y)); for u≥1/d_Y substitute v=d_Yu and use ∫_1^D e^v/v² dv≪e^D/D² for D large, proving remainder O(e^{d_Y L_Y}/(d_Y L_Y²)). With the displayed shift this is O((log L_Y)^{−η})=o(1). High terminal p>Y−2 have tilted weights p^{−1−β_Y+d_Y}≤1/p, even for the minimal β_Y=d_Y where equality holds. Their tilted sum and the original harmonic E tail both tend to zero by Brun. Boundary pairs at p within 2 of Y satisfy these same estimates. We deduce genuine ℓ¹ convergence on height-zero prime labels:

    ∑_{p∈E}|f_Y(p)p^{-s_Y}−1/p|→0.

**Induction at every fixed finite height.** Write H(p) for full maximal stopped history height (height 0 on terminals), Z_j={p>3 prime:H(p)≤j}. We show for every fixed j

    ∑_{p∈Z_j}|f_Y(p)p^{-s_Y}−w(p)/p|→0.                  (1)

The case j=0 is just proved. At height j−1 suppose (1). All local parameters x_{Y,p}=f_Y(p)p^{-s_Y} and x_p=w(p)/p are ≤5^{−.9}<1 eventually, and their sums are bounded. Their completely multiplicative monoid masses then converge in ℓ¹ as well. One elementary proof telescopes the products of local powers and uses z_p=max(x_{Y,p},x_p). The sum of the absolute monoid differences is bounded by ∏(1−z_p)^−1 times ∑_p |x_{Y,p}−x_p|/(1−z_p), uniformly O(∑|x_{Y,p}−x_p|). This works for infinite products by monotone finite-support approximation. The monoid mass at height j−1 is therefore uniformly tight at finite numerical heights along Y→∞. For any nonterminal p at height ≤j, the injective map p↦D(p) places its neighbor in that monoid, and

    f_Y(p)p^{-s_Y} ≤ C f_Y(D(p))D(p)^{-s_Y}

uniformly for s_Y close to one. Thus its tail p>K is bounded by C times the monoid tail D(p)>K−2. This provides uniform tightness on the nonterminal prime labels; the limiting weights are likewise tight because ∑ w/p converges. Pointwise f_Y(p)p^{-s_Y}→w(p)/p then proves (1). In particular finite-height total sums and all fixed-Q cofactor matrix entries at the shifted exponent converge to those of w at exponent 1, using the same monoid ℓ¹ comparison. No uniform assertion is made over all h before the next bootstrap.

**One fixed height anchor.** Let V_h^Y=∑_{p∈Z_h} f_Y(p)p^{-s_Y} and V_h=∑_{p∈Z_h}w(p)/p. Put D0=V_∞<∞. Choose a fixed n so the maximum row sum of M_{w,1,Q}^n is <1/8. Choose ε>0 small for the weighted quadratic bootstrap, then choose one j>n large such that V_j−V_{j−n}<ε/2 and every actual prime below the fixed Q cutoff and the distortion threshold lies in Z_{j−n}. For all sufficiently large Y, (1) and the cofactor matrix convergence imply V_j^Y≤D0+1, V_j^Y−V_{j−n}^Y≤ε, and Λ^n R(M_{f_Y,s_Y,j−1,Q}^n)≤1/3, where Λ is the high-prime p versus D(p) distortion and Λ^n≤2. The R59 weighted largest-height recurrence, valid uniformly for .9≤s_Y<1, gives for h>j

    V_h^Y−V_j^Y ≤ (V_{h−1}^Y−V_{j−n}^Y)/3
      + C_n exp(C_n V_{h−1}^Y)(V_{h−1}^Y−V_{j−n}^Y)^2.

Its proof extracts pairs of high child occurrences for the quadratic part and uses the fixed n-step lower-height cofactor matrix for the unique-high path. Each finite h sum is convergent by the height induction above (and the high terminal penalty). All constants here are independent of Y. Inductively V_h^Y−V_j^Y≤ε for all h≥j, since ε chosen initially makes the right side ≤ε whenever V_{h−1}^Y−V_j^Y≤ε. Let h→∞ to obtain the uniform prime sum. Moreover ε may be chosen arbitrarily small before choosing j. By (1) we can ensure V_j^Y≤V_j+ε≤D0+ε for sufficiently large Y, and the same induction gives ∑_p f_Y(p)p^{-s_Y}≤D0+2ε. Thus the limsup of the full prime sum is ≤D0 by letting ε→0 after the Y limit. Fatou and pointwise convergence give liminf≥D0. Nonnegative pointwise convergence together with convergence of the full masses proves ℓ¹ convergence of these complete prime measures (for each finite test set, the tails of both positive measures can be made small). The argument is uniform for β_Y≥d_Y: the upper bound follows from the minimal penalty and for any fixed finite prime set all high terminal rewards are eventually exactly zero, independent of the penalty. The multiplicative ℓ¹ comparison already used at finite heights therefore applies to the complete weighted monoid, giving

    ∑_{(n,6)=1}|f_Y(n)n^{-1+d_Y}−w(n)/n|→0.

In particular its Euler product at s_Y converges to the actual Euler product at 1 and is uniformly bounded; Rankin proves the stated integer count. This proves the second alternative.

## 5. Actual consequence and limitations

Fix A>0, choose Y=(log X)^A, and put L=log X, H=log L. Then d_Y L=(1+o(1))L log H/(A H). In the second case, on the genuine dyad of prime roots, with the minimal vanishing penalty,

    ∑_{X<p≤2X} exp(−λF(p)−d_Y B_{(log X)^A}(p)) ≪ X exp(−d_Y L).

In particular for any fixed b<1 and K≥0,

    #{X<p≤2X: F(p)≤K, B_Y(p)≤bL} ≪ X exp(−(1−b)d_Y L+λK).

For K=o(d_Y L), a genuinely supplied same-dyad cohort of ≥X exp(−o(d_Y L)) prime roots with F≤K would therefore have high terminal logmass above the moving cutoff at least (1−o(1))L on all but an o(1) fraction of that cohort. Explicitly if the cohort size is ≥X exp(−r_X), r_X=o(d_Y L), choose gap δ_X=(r_X+λK+ω_X)/(d_Y L)→0 for some ω_X→∞ with ω_X=o(d_Y L) and use b=1−δ_X in the exact preceding inequality. This asserts nearly the full input log-height L in actual high terminal leaves; it is not necessarily a 1−o(1) *fraction of the total* terminal logmass if that total is larger than L. In particular it forces actual terminals above Y, and even a large high-leaf logmass, rather than merely a fixed positive fraction with fixed β.

Choosing Y=exp(L^γ), 0<γ<1, produces d_Y L=(γ+o(1))L^{1−γ}H and exactly the same moving localization. A fixed β>0 is permitted too, giving the weaker bound for F≤a d_Y L, B_Y≤b d_Y L when λa+βb<1. All these are genuine upper bounds on the same cohort, and the conditional localization applies to any supplied positive cohort at the described scale. Such an independent lower on the low-F cohort is not established here. In the first case the required twin-prime supply already follows directly from the primitive-root witnesses' failure.

The fixed-temperature condition is essential: the cutoff Y at which ℓ¹ convergence and the fixed-anchor induction become effective depends on λ and the matrix/height choices. Once beyond a suitable threshold, the proof bounds the prime Dirichlet sum by D0(λ)+C for any prescribed fixed C>0, and the monoid Euler product by exp(D0(λ)+C′) with absolute C′ if C≤1, from the convergent higher prime powers at s_Y≥.9. The independent R59 actual Laplace normalization then gives respective constant sizes O(1+log(1/λ)) and O(1/λ) as λ→0. This controls the size of the bound, not its onset threshold. Nothing here allows λ→0 with Y or X so that the actual normal-order or Gaussian typical-prime lower bounds would contradict the estimate. The first part provides an order-λ operator gap, but no uniform finite-height shift or norm estimate at the moving temperature. This is a real moving-cutoff upper and localization implication, not twin-prime infinitude itself.
