# A uniform lower bound for the limiting weight of already existing terminal labels

This is a consequence of the Round 21 actual labelled-prime hitting law and rare-tag comparison, using the externally stated Hughes theorem as in those notes. It quantifies the earlier strict positivity without inferring any new twin endpoint. All labels are genuine primes; the terminal set E is the set of literal endpoints of true twin pairs above 3.

Let T be a nonempty finite subset of E contained in [5,Z]. Put

    m_T = Σ_{t∈T} log(t)/t.

Let h_T(p) be the actual probability of stopping at a terminal in T under the Round 21 size-biased child chain; λ(T) is its limiting absorption mass. For each fixed ε>0,

    λ(T) ≫_ε m_T / max{1, log(2Z), m_T^(−ε)}.                (1)

The implicit positive constant is uniform in T,Z. In particular, for every actual terminal t,

    λ({t}) ≫_ε (log t/t)^(1+ε)                              (2)

for large t (or with an adjusted constant for all t>3). This gives inverse-prime exponent 1+ε with arbitrarily small fixed ε, not a claimed exact inverse-prime asymptotic or a uniform statement in ε.

## Proof

Write N_T(p)=log p·h_T(p) and F_T(u)=Σ_{3<q≤exp u} N_T(q)/q. These are nonnegative and N_T(q)≤log q. The terminal normalization is exact: N_T(t)=log t on T, so F_T(u)≥m_T for u≥log Z. By the actual R21 absorption law,

    F_T(u)/u → λ(T).                                       (3)

At any prime p>2Z+2 the usual first-child recursion (with the actual v_q(D(p)) multiplicities) holds:

    N_T(p) = (log p/log D(p)) Σ_{q|D(p)} v_q(D(p))N_T(q).

Indeed p is either nonterminal or belongs to a pair whose two endpoints are outside T; in the latter case both sides are zero. The factor log p/log D(p) is 1+O(1/(p log p)), and the sum is nonnegative.

Fix a near-end exponent 1/2<α<1 in R21's rare-prime-tag theorem, and a fixed 0<d<1/2. Put L=log X. Use its two-sided relative + additive estimate on q∈[X^d,X exp(−L^α)] with bounded nonnegative tag g(q)=N_T(q)/L. For q≤X^d the ordinary BV theorem in reduced classes mod 6q, for each of the two signs, gives the first-power lower with expected total coefficient X/(q−1)≥X/q and arbitrary additive inverse-log saving after paying the bounded O(L) tag weight. There is no loss on the low primes from discarding higher multiplicities in a lower bound. Thus with fixed δ>0 sufficiently small and each fixed A>0, uniformly in T, for X>2Z+2 sufficiently large,

    M_T(X):=Σ_{X<p≤2X} (log p)N_T(p)
       ≥ X [(1−C L^(−δ)) F_T(L−L^α) − C_A L^(−A)].         (4)

Uniformity in T follows from the source tag bound ≤1 and the ordinary maximum reduced-class error in BV. This is not an application of the fixed-tag positivity statement by itself.

Choose A so that ε(A−δ)>1. Choose a sufficiently large fixed constant C_ε and set

    L_0=C_ε max{1, log(2Z), m_T^(−ε)}.

For L≥L_0 the available delayed argument L−L^α is ≥log Z, and C_A L^(−A)≤C L^(−δ) m_T. Thus the additive error in (4) can be absorbed at relative cost O(L^(−δ)), uniformly over these T,Z. In particular the anchor scale must depend on the actual initial mass; the apparently attractive choice L_0 proportional to log Z alone does NOT in general absorb this additive error for a single large label.

Now integrate (4) with weight 1/(X² log(2X)) over exp(L_0)≤X≤exp(v)/2. For each prime p in that interval of dyads, log p/log(2X)≤1 when X<p≤2X, and the integral of X^(−2) over p/2≤X<p is exactly 1/p. Therefore

    F_T(v)−F_T(L_0)
      ≥ ∫_{L_0+log2}^v (1−C s^(−δ)) F_T(τ(s)) ds/s,
    τ(s)=s−log2−(s−log2)^α,                                (5)

with the constant enlarged if needed. For s sufficiently large τ(s)≤s−1 and τ(s)≥s(1−C_0 s^(−β)), with β=min(δ,1−α)>0. The factor in (5) is ≥1−C_1 s^(−β).

Here is an explicit subsolution; it retains coefficient one in the integral, rather than replacing a dyadic coefficient by the smaller rough bound 1/(2 log 2). Set V(s)=s exp(K s^(−β)) with fixed Kβ>C_0+C_1, enlarge L_0's constant so V is increasing there. Then

    V'(s)=exp(K s^(−β))(1−Kβ s^(−β))
      ≤ (1−C_1 s^(−β)) V(τ(s))/s.

The last inequality uses τ(s)≤s and its displayed relative lower. Choose a positive c of size m_T/L_0 with c V(L_0+log2)≤m_T. On the relevant initial delay interval [τ(L_0+log2),L_0+log2], the assertion F_T≥cV holds by the terminal anchor, since L_0 is chosen so large that V and τ are increasing on the required range and τ(L_0+log2)≥log Z. After that use (5), the differential subsolution inequality and induction on successive unit intervals (τ(s)≤s−1), to get F_T(v)≥cV(v) for all large v. The induction keeps the actual nonnegative additive base F_T(L_0)≥m_T. Since V(v)/v→1, (3) proves (1).

## Relation to actual Brun reciprocal mass

For an existing terminal cohort T⊂[Y,2Y] with m_T≥(log Y)^(−B) for a fixed B>0, choose ε<1/B. Then the denominator in (1) is O(log Y), so

    λ(T) ≫_B Σ_{t∈T}1/t.                                  (6)

This is an actual comparison with the terminal reciprocal mass, on arbitrary already present dyadic cohorts with that inverse-log harmonic lower. It does not assume a twin asymptotic or assert that such cohorts exist arbitrarily high. In particular an isolated prime terminal t has m_T=log t/t, far below any fixed inverse-log mass, and incurs the extra scale in (2).

The R21 tail theorem already gives λ({t∈E:t>Y}) ≪_η (log Y)^(−1/2+η), hence an individual logarithmic upper but not an upper comparable to 1/t. The present lower does not improve that upper. The single-tag additive error in the printed Hughes input is the obstruction to replacing m_T^(−ε) in the chosen anchor scale by log Z: even its arbitrary fixed inverse-log saving need not be smaller than a polynomial-size single-prime tag's reciprocal mass. Nothing here asserts an error relative to one such isolated progression, nor a uniform A growing with Z. A genuine estimate λ({t})≍1/t (or a substantially sharper uniform upper) would need additional input.

The sum of reciprocal genuine twin endpoints is finite by the ordinary Brun upper estimate; (6) is consistent with that fact. Both (1) and (2) presuppose actual terminal labels. Their lower bounds are zero when there is no terminal in the queried set and do not give an independent positive mass outside every finite actual palette. Thus they do not establish the infinitude of twin primes.

## Simultaneous coverage of a growing actual terminal palette

Use additionally the Round 22 uniform quadratic concentration estimate: for every test |f|≤1 on the actual terminal endpoints, and b<1/2,

    E_{p in the true-prime dyad} |h_f(p)−λ(f)|² ≪_b L^(−b).

(The same conclusion below applies whenever this uniform estimate has been established under the stated external analytic inputs.) For an arbitrary finite set U of terminal labels, choose independent ±1 signs on U and set f=0 off U. Averaging the quadratic estimate over these signs cancels all cross terms and gives the NUMBER-INDEPENDENT bound

    E_p Σ_{t∈U}|h_t(p)−λ_t|² ≪_b L^(−b).                  (7)

This argument is valid also for a growing finite U since the original quadratic estimate was uniform in the test; no assertion of independence of actual endpoint occurrences is made.

Fix any c<1/4 and take U to be the actual endpoints t≤L^c. Choose b<1/2 and ε>0 so that 2c(1+ε)<b. By (2), uniformly for all t∈U, λ_t≫_ε L^(−c(1+ε)), adjusting finitely many small labels harmlessly. If for any t∈U one has h_t(p)<λ_t/2, that root's sum in (7) is at least a constant times L^(−2c(1+ε)). Markov therefore gives

    Pr_p(there exists t∈U with h_t(p)<λ_t/2)
        ≪_{b,ε} L^(−b+2c(1+ε)) = o(1).                    (8)

More precisely choose one fixed ω>0 with 2c(1+ε)+2ω<b. Replacing the half-threshold in (8) by the relative threshold L^(−ω) λ_t gives failure probability O(L^(−b+2c(1+ε)+2ω))=o(1). Thus h_t(p)/λ_t=1+O(L^(−ω)) simultaneously for ALL t∈U on one typical-root set, with the same fixed relative rate for the entire moving palette.

In particular almost every true prime in the dyad has ALL of the actual terminal endpoints up to (log X)^c in its same full factor genealogy, simultaneously. This is not a selection of different prime roots for different labels. There was no union-bound cost for the size of U, nor any assumed density of the endpoints.

Moreover let ℓ_t(p) count the literal occurrences of t in the full true tree. As in R21, the probability of an occurrence equals log t/log p times the product of the ancestor ratios log r/log D(r). This product is bounded above and below by absolute constants because every nonterminal path descends by at least a fixed factor and the sum of 1/(r log r) on it is bounded. Thus (8) supplies, on the same almost-all root population, the simultaneous multiplicity lower

    ℓ_t(p) ≫ λ_t L/log t
           ≫_ε L (log t)^ε/t^(1+ε)   for all t∈U.           (9)

The endpoints in U must already exist. If the terminal set is finite then the growing palette simply stabilizes at that finite set. These are uniform actual-history abundance statements conditional only on the already present labels, not a new endpoint existence criterion.
