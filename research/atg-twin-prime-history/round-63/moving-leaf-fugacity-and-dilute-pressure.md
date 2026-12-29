# R63: a moving leaf-fugacity critical readout and a quantitative dilute terminal-pressure envelope

Use N(p) for the number of actual literal terminal leaves in the stopped signed history of p>3, with multiplicity. N=1 on the actual terminal set E, N(p)=N(D(p)) on every nonterminal, and N≥2 there because D(p) is composite. Extend N completely additively on the units of six. Put f_c(n)=c^{N(n)}, 0<c<1. We use the elementary classical upper-sieve input in the R63 lead note, which gives at s=1

    ∑_{X<p≤2X} f_{c0}(p)≪ X/log²X,
    V_c:=∑_p f_c(p)/p=O(c),  Z_c:=∑_{(n,6)=1}f_c(n)/n=1+O(c)

for a fixed c0<1 and uniformly 0<c≤c0. The uniformity follows from N≥1, hence f_c≤(c/c0)f_{c0}. The same dyadic upper proves ∑_p f_c(p)(1+loglog(3p))^C/p≪_C c for each fixed C. No Ford matrix, primitive-root theorem, or Hughes transfer is used in the results below.

## 1. Moving-fugacity critical scale, including a fixed nonzero Mellin shift

Fix 0<σ<1. Let U=log Y, take a fugacity c=c_Y∈(0,c0] allowed to tend to zero, and define

    H_c=log(1/c),   K=log U+H_c,
    d_Y=[K+log K−A]/U,   s_Y=1−d_Y,

where A is a sufficiently large fixed constant and c0 is a sufficiently small fixed constant (choices may depend on σ). Work uniformly when 0<d_Y≤1−σ, which includes c_Y=Y^−κ for any fixed 0<κ<1−σ and Y sufficiently large. Indeed in that case s_Y→1−κ, rather than approaching one. Define B_Y(p) as the actual high terminal logarithmic leaf mass, a pair being high iff its larger endpoint exceeds Y. Put

    g_Y(p)=f_c(p)e^{−d_Y B_Y(p)}p^−s_Y,
    g_c(p)=f_c(p)/p,
    T_d(Y)=∑_{t∈E, pair low at Y}(t^{d_Y}−1)/t.

**Theorem.** Uniformly in this moving family, for sufficiently large Y the shifted prime and unit-integer Dirichlet sums converge, and for constants depending only on the fixed inputs (including σ,A,c0),

    ∑_{p∉E}|g_Y(p)−g_c(p)| ≪ (1+log U)^C/U,
    ∑_p g_Y(p) − V_c = c T_d(Y)+O((1+log U)^C/U).              (1)

If Z_Y=∑_{(n,6)=1}g_Y(n) by multiplicative extension, then

    log Z_Y−log Z_c = c T_d(Y)+O((1+log U)^C/U+c).             (2)

In particular (2) has o(1) error as c_Y→0. This extends the fixed-c, fixed-offset result of the R63 lead note to offsets of size log(1/c_Y), and even to shifted exponents bounded away from one. It is a critical pressure *calibration*, not a positive lower on that pressure.

### 1.1 Small tilted boundary, despite the moving scale

The ordinary Brun upper for the actual terminal set gives reciprocal log-height cell mass O((1+u)^−2). The usual partial sum integral therefore gives

    T_d(Y) ≪ d log(1+1/d)+exp(dU)/(d U²)

when dU≥1, d≤1−σ; the fixed initial cells cost O(d). For example split at u=1/d and use ∫_1^V e^v/v² dv≪e^V/V² for V large. The key balance is the exact identity

    c exp(d_Y U)=e^−A U K.

Hence c T_d(Y)≪ c+e^−A uniformly, since dU=K+log K−A∼K as K→∞. On high terminal t the two weights g_Y(t),g_c(t) coincide exactly at c/t. Define b on primes to be g_c on nonterminals and g_Y on terminals, with multiplicative extension. Its prime pressure is V_c+cT_d(Y)≪ c+e^−A. Choosing A large, then c0 small, makes this as small as desired. Each individual local b(p)≤c because s_Y≥σ>0. For the positive Euler product on b, the geometric occurrence formula therefore implies

    ∑_{a≥5,(a,6)=1} b(a)(1+Ω(a)) ≪ c+e^−A.                (3)

The right side can be made a sufficiently small fixed constant to absorb the nonterminal linear recurrence. Notice that the smallness in (3) no longer comes only from c: the moving terminal tilt was deliberately balanced to keep its total pressure small.

### 1.2 An actual three-prime forcing estimate uniform at s bounded away from zero

For a fixed integer a≥5 prime to 6, fixed signs, and R<t≤2R, the three actual requirements t prime, D(t)=t±2 prime, and the true parent a t±2 prime have the upper bound

    O_σ(S(a) R/log³R + R^θ),\qquad
    S(a)≪(1+loglog(3a))^C,

where θ can be any fixed number in (0,σ). Here unite the finitely many sign cases by separate upper bounds. The proof is the elementary three-form Selberg upper sieve: at primes ℓ>3 the three zero classes are distinct except at divisors of a or a±1; these exceptions cost the product ∏_{ℓ|a(a±1), ℓ>3}(1+C/ℓ)≪(1+loglog(3a))^C. The sieve weights can be supported at a sufficiently small fixed power of R (depending on θ). Their square expansion counts by CRT with at most 3^{ω([d,e])} rounding per term and coefficients ≪log³R; choosing that power less than θ/3 absorbs all logarithmic factors and gives O(R^θ). The normalized Selberg denominator contains at least half of the full product on a still smaller fixed sieve cutoff: its independent factor-choice log expectation is at most 3∑_{ℓ≤z}logℓ/ℓ≪log z, so Markov at the support radius retains half. This proves the stated uniform upper for every a, with no size restriction on a and no lower prime distribution theorem. If some small modulus obstructs all three prime forms the upper is only easier.

Let δ(t)=b(t)−g_c(t)=c(t^{d_Y}−1)/t on low true terminals and zero otherwise. Summing the above three-form upper over t≤Y with this nonnegative weight gives for each fixed a

    ∑_{t actual terminal, a t±2 prime} δ(t)
       ≪_σ S(a)c[d_Y+exp(d_Y U)/(d_Y U³)].                    (4)

Indeed the main dyadic sum is the log-height integral with u^−3 instead of u^−2: the part u≤1/d costs O(d), and the remainder O(exp(dU)/(dU³)). The rounding sum is ≪c d∑_R(log R)R^{d+θ−1}≪_σ c d, since d≤1−σ and θ<σ fixed. Thus (4) does not require d→0. In the moving critical regime its right side is bounded by

    O_σ(S(a)(1+log U)/U):

c exp(dU)/(dU³)=e^−A K/(dU U)≪1/U, while c d≪[c log U+cH_c+c log K]/U≪(1+log U)/U because cH_c≤1/e and d≤1−σ implies K=O(U).

The total cofactor moment needed in (4) is polynomially bounded in log U, uniformly in c. In fact

    ∑_p b(p)(1+loglog(3p))^C ≪ c+cT_d(Y)(1+log U)^C.

This follows from the R63 baseline dyadic bound and the fact the perturbation is supported on terminal p≤Y. Under the normalized monoid Euler law for b the prime exponents are independent geometric variables with parameters b(p)≤c0. All fixed Ω moments are bounded because ∑ b is bounded. Using loglog(3a)≪1+log(1+Ω(a))+max_{p|a}loglog(3p), together with E[(1+Ω)v_p(a)]≪b(p) under this law, gives

    ∑_a b(a)(1+Ω(a))S(a) ≪ (1+log U)^C′.                     (5)

This is an absolutely summed cofactor estimate including arbitrarily large a.

For nonterminal p, b(D(p))−g_c(D(p)) is bounded by the positive telescoping of the child product, one marked terminal occurrence at a time:

    0≤ b(D(p))−g_c(D(p))
       ≤∑_{t|D(p), t∈E} v_t(D(p)) δ(t) b(D(p)/t).

If t is a chosen occurrence then cofactor a=D(p)/t≥5 and the multiplicity factor is at most Ω(a)+1. Summing over true prime parents p, (4)–(5) now yield aggregate O((1+log U)^C/U). The signed exponent distortion satisfies, uniformly for σ≤s_Y≤1,

    |(D(p)/p)^s_Y−D(p)/p|≪d_Y/p,
    g_c(D(p))≤c²/D(p)

since the neighbor of a nonterminal is composite. Its total contribution is O(c² d_Y)≪(1+log U)/U, even when d_Y stays bounded away from zero. Hence the actual residual

    R_Y(p)=|(D(p)/p)^s_Y b(D(p))−g_c(p)|

summed over nonterminal roots is O((1+log U)^C/U). This is the new uniform residual rate; the two-prime terminal tag and the genuine affine parent are kept together throughout.

### 1.3 Direct contraction and calibration

Let e(p)=|g_Y(p)−b(p)|, zero on terminals. At a nonterminal,

    e(p)≤R_Y(p)+(D(p)/p)^s_Y |g_Y(D(p))−b(D(p))|.

In the product expansion at b a first-order error occurrence q carries its cofactor a≥5 and multiplicity v_q(a)+1≤Ω(a)+1. Sum over true p, then drop primality and all restrictions on the cofactor and the at most two signs. Formula (3) makes the total linear coefficient ≤1/4, by the initial choices A,c0; p↦D(p) is also injective here. For higher terms, the second derivative of the positive Euler product ∏(1−b(p)−τe(p))^−1, 0≤τ≤1, bounds the total by C(∑e)^2 whenever ∑e≤a small constant. The constants are uniform because ∑b is small, b(p)≤c0 and all child exponents are in the smaller actual height layer. This includes repeated prime factors with their full binomial multiplicities.

At each finite height h, summing over roots of height ≤h gives E_h≤η_Y+E_{h−1}/4+CE_{h−1}², E_0=0, where η_Y=O((1+log U)^C/U) is the residual. The finite-height sums exist by the Euler recursion from the summable terminal boundary (high terminal tilted weights c/t). A uniform induction gives E_h≪η_Y for all h and large Y. Monotone convergence proves (1). Since both g_Y(p) and g_c(p) are ≤c and their prime sums are bounded, the contribution to either logarithmic Euler product of prime powers of order ≥2 is O(c), giving (2). This argument does not rely on a common p^−1.8 dominating series, which would be invalid for some of the fixed Mellin shifts in this moving family.

### 1.4 Fixed-power fugacity gives bounded log-window terminal localization

Take c_Y=Y^−κ, 0<κ<1−σ fixed. Then d_Y→κ, and c_Y exp(d_Y U)∼κ e^−A U². Suppose the prime pressure excess in (1) is bounded below by a fixed δ>0 along an unbounded sequence Y. Then c_Y T_d(Y)≥δ/2 eventually on that sequence. For any fixed M>0 the portion of this terminal pressure with t≤Y e^−M is bounded, by the same Brun integral, by O(c_Y+e^−κ M/2) for sufficiently large Y. Choose M fixed large depending on δ,κ. The remaining true terminal t∈[Y e^−M,Y] then have weighted pressure bounded below. Each individual terminal weight c_Y(t^d−1)/t in this interval is O_{κ,M}(U²/Y), so there are ≫_{δ,κ}Y/log²Y actual terminal endpoints in that fixed-ratio interval. Pigeonhole among O(M+1) dyads yields a near-end dyad with ≫X/log²X true lower twins. Conversely such a natural-scale true twin lower in a fixed-ratio interval below Y yields a positive terminal pressure if d_Y→κ>0 (up to the bounded pair-cutoff discrepancy). Thus the critical window can be a bounded number of log dyads, not just the elongated near-end log window of a fixed fugacity. The antecedent positive pressure lower is not proved: shrinking c assigns strong penalty to every nonterminal leaf count, and no independent source supplies enough true roots in this weighting.

## 2. Quantitative dilute-boundary pressure below the unshifted abscissa

The following is independent of the compensated critical calculation. Set T(s)=∑_{t∈E}t^−s, and consider finite T(s), 0≤s≤s_max for fixed finite s_max. Put V_c(s)=∑_{p>3} c^{N(p)}p^−s. R63's elementary zero-fugacity result proves convergence for each fixed s>the terminal abscissa if c is sufficiently small. One can give a stronger explicit envelope, allowing the terminal pressure cT(s) not to tend to zero.

**Dilute-boundary theorem.** Let c→0 and s=s(c) in [0,s_max] with T(s)<∞ and cT(s)→z satisfying 0≤z<z_*:=2log 2−1. Let v_−(z) be the smaller nonnegative solution of

    2v+1−exp(v)=z,      0≤v<log 2.

Then for sufficiently small c the weighted prime sum converges and

    z ≤ liminf V_c(s) ≤ limsup V_c(s) ≤ v_−(z).                 (6)

In particular for each z0<z_* there is a uniform small c range in which every such s with cT(s)≤z0 has convergent actual prime pressure bounded by a fixed number less than log 2. This gives a quantitative terminal-pressure upper envelope, not an equality or a new lower for terminal counts.

To prove it, use actual finite-height masses V_h(c,s). Every individual prime weight x_p=c^{N(p)}p^−s is ≤c. Therefore its monoid Euler sum has logarithm ≤(1+O(c)) V_h, using the bound on higher powers ∑_{m≥2}x^m/m≤c x/[2(1−c)]. Removing both constant and linear terms, the total composite monoid weight is at most exp((1+O(c))V_h)−1−V_h. For actual nonterminal parent p>P with a fixed numerical cutoff P, the signed distortion is (D(p)/p)^s≤1+O_{s_max}(1/P) uniformly. For nonterminal p≤P the total weight is O_P(c²) since N≥2. The positive injective D map and lower-height child recursion therefore give

    V_h(c,s) ≤ cT(s)+O_P(c²)
       +(1+O_{s_max}(1/P))[exp((1+O(c))V_{h−1}(c,s))−1−V_{h−1}(c,s)].

The function 2v+1−e^v increases from 0 to z_* on [0,log2]. For z<z_* choose v strictly between v_−(z) and log2. There is a strict margin z+e^v−1−v<v. Choose P sufficiently large (fixed), then c sufficiently small so the small errors and the boundary cT(s) preserve this margin. The right side is increasing in V_{h−1}; induction bounds every height by v, starting at the terminal mass. This proves convergence and limsup≤v. Let v↓v_−(z); the lower liminf is just restriction to actual terminals. The uniform z0 version follows by the same fixed v above v_−(z0). For z near zero, v_−(z)=z+z²/2+O(z³), agreeing with the quadratic small-boundary regime but quantifying the nonzero dilute pressure interval. Nothing here asserts convergence above z_*; the constant comes from the upper majorant, not a sharp physical phase transition.

There is also an elementary coefficientwise analytic bound when T(s)<∞ at fixed s. Let A_k(s)=∑_{p:N(p)=k}p^−s. Set C_s=(1+2/5)^s for s≥0. Every actual rooted stopped tree can be assigned one plane ordering of its children (e.g. sort actual prime labels), with ≥2 ordered children at internal nodes. For each plane shape and ordered tuple of terminal leaves the actual root is uniquely determined, if it exists, by the involution p↦D(p) and the signed product at every internal node. Its Dirichlet weight is ≤C_s^{#internal} times the product of leaf weights. Summing independent terminal assignments gives

    A_k(s) ≤ T(s)^k [z^k]F_s(z),
    F_s(z)=z+C_s F_s(z)^2/(1−F_s(z)).

This includes all multiplicities; it is a majorant by plane trees, not an assumption that arbitrary trees produce prime roots. The generating solution with F_s(0)=0 has radius (√(C_s+1)−√C_s)², from the discriminant (1+z)²−4(C_s+1)z. Consequently the actual prime series is absolutely holomorphic in complex c for |c|T(s) smaller than this explicit radius. The unordered Euler argument above improves the dilute pressure range as c→0. These bounds quantify the genuine leaf-fugacity generating function without introducing a modular operator or counting fictitious prime supplies as real ones.

## 3. Fixed and growing cutoffs: an unweighted case and a short-interval readout

A second moving-fugacity regime permits exponents approaching zero or becoming negative. Fix 0<δ<1, let 1≤d=d_Y≤Y^δ, U=log Y, and choose

    c_Y=κ d U² e^−dU,     s_Y=1−d,

with a sufficiently small fixed κ>0. Then, uniformly throughout this range,

    ∑_{p∉E}|f_{c_Y}(p)e^{-d B_Y(p)}p^{-s_Y}−g_{c_Y}(p)|
        ≪ (1+log U)^C/U,
    ∑_p f_{c_Y}(p)e^{-d B_Y(p)}p^{-s_Y}
        =c_Y T_d(Y)+o(1),                                     (7)

and the corresponding unit-integer Euler logarithm is c_Y T_d(Y)+o(1). In (7) the baseline V_{c_Y}=O(c_Y) has been absorbed in o(1). The constants may depend on δ and the fixed κ choice, but not on d,Y in the range. All sums on the shifted side really converge, including when s_Y≤0. The case of a fixed 0<d<1 with the same c_Y also follows from Section 1 (or the dyadic argument below with a fixed-ratio partition), allowing κ small depending on d. At d=1, (7) gives the especially simple **unweighted compensated sum**

    ∑_{p>3} c_Y^{N(p)} e^{-B_Y(p)}
       = c_Y #{t∈E: terminal pair is low at Y}+o(1),
    c_Y=κ(log Y)²/Y.                                         (8)

The difference between T_1(Y) and the indicated endpoint count is the bounded terminal harmonic sum. The same choice is made on each actual leaf, not on a synthetic endpoint label.

### 3.1 Short-interval sieve bounds and the tilted terminal boundary

Choose a fixed a0∈(δ,1). Divide the upper range t∈[Y^{a0},Y] into log-height cells (Y e^{-(j+1)/d},Y e^{-j/d}], with right endpoint R_j, truncating the last cell at Y^{a0} (for an upper bound keep the entire last cell). Each cell has length H_j∼R_j/d, and log H_j≍log Y since d≤Y^δ. The elementary two- and three-form Selberg upper sieve of Section 1 applies on intervals of this length, not just dyads: the rounding uses the interval length H_j, the forbidden root counts and singular factors are independent of its position, and all tested actual prime values exceed the chosen small-power sieve cutoff (for the last cell too). Thus in each cell the true terminal count is O(H_j/U²+H_j^θ), and for a fixed cofactor a≥5 prime to six the three-form actual count with prime parent a t±2 is O(S(a)H_j/U³+H_j^θ), for a fixed 0<θ<1. The finitely many signs are separated; all coefficients and cofactor sizes are allowed and the implied constants may depend on a0,δ,θ but not on a. The proof is the same root-count Selberg estimate as before, using a sufficiently small fixed power of H_j for its support and the product lower bound for its denominator.

For d≥1 the local terminal perturbation δ(t)=c_Y(t^d−1)/t is bounded by c_Y R_j^{d−1} in the jth cell. Consequently its terminal main sum on this range is at most

    C ∑_j c_Y R_j^d/(d U²) = C κ∑_j e^{-j} ≪ κ.

The triple-prime main sum is at most C S(a)κ/U by the same geometric series. The CRT rounding contributes in either case at most

    C ∑_j c_Y d^{-θ} R_j^{d+θ−1}
      ≪ c_Y d^{-θ}Y^{d+θ−1}
      = κ U² (d/Y)^{1−θ}=o(1),

uniformly, since (d+θ−1)/d≥θ for d≥1 and d≤Y^δ. For t<Y^{a0}, the crude sum over all integers of the nonnegative δ(t) is at most c_Y Y^{a0 d} = κ d U² exp(−(1−a0)dU), negligible uniformly. Therefore c_Y T_d(Y)≪κ+o(1), and for each fixed actual cofactor a the true terminal-parent forcing has upper bound O(S(a)/U), with smaller rounding and lower-range errors absorbed. These estimates are literally short-interval sieve estimates even when the exponent d grows.

As before define b(p)=g_c(p) on nonterminals, g_Y(p) on terminals. The prime pressure is O(c_Y+κ), and its maximal local factor tends uniformly to zero: for a low terminal b(t)=c_Y t^{d−1}≤c_Y Y^{d−1}=κ d U²/Y=o(1), and high terminal weights are c_Y/t. Nonterminal baseline weights are also at most c_Y. Thus κ sufficiently small makes the linear cofactor norm ∑_{a≥5}b(a)(1+Ω(a)) as small as required. The singular-factor cofactor moment is polynomial in log U by the same geometric occurrence argument of Section 1, since the perturbation is supported on p≤Y and has total bounded mass. Aggregate marked true terminal-parent forcing is O((1+log U)^C/U).

### 3.2 Large negative exponents do not invalidate the recursion

For d growing the distortion factor (D(p)/p)^{1−d} is not uniformly bounded at small p. Separate actual nonterminal p≤P where P=max(5,ceil(C₁d)) for a sufficiently large fixed C₁. Uniformly P≪d, P<Y for large Y. Their entire direct shifted error relative to b, summed without any sieve, is bounded by

    ∑_{5≤p≤P, p nonterminal}(g_Y(p)+g_c(p))
       ≤ c_Y²(P^d+P)=o(1/U),

because N≥2, e^{-dB_Y}≤1, d≥1, and log P≤δ U+O(1). On the actual high nonterminal p>P the distortion is uniformly bounded, and its difference from D(p)/p is O(d/p) by the mean-value bound using |log(D(p)/p)|≪1/p. Since g_c(D(p))≤c_Y²/D(p), the total signed distortion residual here is O(c_Y² d/P)=o(1/U). The marked terminal perturbation contribution on such high p is bounded by the preceding short-interval three-form estimate; dropping the requirement p>P only enlarges that positive forcing. Thus the aggregate residual on high parent rows plus the independent direct low-root error is O((1+log U)^C/U).

To prove convergence when s_Y≤0, proceed by simultaneous height induction. At terminal height zero the true tilted weights are summable by the upper boundary above and the high terminal weights c_Y/t. Their maximal factor is <1/2 for large Y. At each next height assuming local child weights <1/2 and their sum finite, their monoid Euler product converges; the signed distortion at this fixed Y is finite even on low p, so the actual parent sum at the new height is finite by injectivity of D. Then apply the error expansion only on p>P, where the distortion is bounded uniformly. All first-order marked child terms, low or high, are controlled by the small cofactor norm in (3); higher terms by the uniform positive Euler second derivative as long as total child error is small. Add the direct low-root error. Thus E_h≤η_Y+E_{h−1}/4+C E_{h−1}² with η_Y=O((1+log U)^C/U), starting at E_0=0. This bounds E_h≪η_Y at all heights and in particular the local true child weights remain ≤max b+E_h<1/2. It closes both the convergence and the small-error induction without presuming convergence at a negative s. Monotone convergence yields the prime assertion in (7). The true tilted prime pressure is bounded and its maximal factor tends to zero (bounded by max b+total error), so prime powers ≥2 contribute o(1) to its logarithmic Euler product. This proves the integer assertion and (8).

### 3.3 Actual short-window consequence, not a new supply

Suppose the shifted pressure in (7) is bounded below by a fixed positive number along a sequence of cutoffs in this range. Then c_Y T_d(Y) is bounded below. By the same cell-wise terminal upper, cells j≥M contribute O(κ e^{-M}) plus uniformly vanishing rounding and lower-range errors. Choose fixed M sufficiently large. Thus a positive pressure lies in [Y e^{-M/d},Y], an interval of length O(Y/d). Every individual terminal weight in that interval is ≤κ d U²/Y. It follows that there are ≫Y/(d log²Y) actual terminal endpoints, hence the same order of true lower twins, up to O(1) pair-cutoff discrepancy, in that near-end interval. Conversely a natural-scale lower of actual terminals in a fixed such window implies a nonvanishing terminal pressure, because throughout the window c_Y(t^d−1)/t is bounded below by a fixed positive multiple of κ d U²/Y for large Y. This remains a conditional characterization: we do not establish the pressure lower. The new statement is that an exact weighted same-physical-history readout of the actual terminal population can focus on short windows of length Y^{1−δ}, with elementary sieve accuracy at those windows and no large residue operator. Taking d fixed recovers the ordinary bounded-ratio log window; d=1 additionally gives the unweighted identity (8).
