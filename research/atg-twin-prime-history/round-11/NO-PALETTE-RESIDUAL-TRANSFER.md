# What a positive all-prime approximate residual sample would have to show

2026-12-28. Independent supplement to the Round 10 common-start condition. The positive sample in §3 uses all actual primes and Bombieri–Vinogradov, not insertion of any known terminal color. It concerns a relaxed prefix test, under the finite-color hypothesis. The transfer in §2 is a stronger *sufficient* positive target, not an established lower bound. No twin infinitude is proved.

Write Q=6^n, h=Q², B=2^h, L=log B, H=log L, and 0<τ<5/12. Let U be the actual upper twin primes u≥7 and κ=limsup_X log(1+#(U∩[1,X]))/log X. Use the actual normalized history polynomial G_n(t), degree d, envelope M, traces F_j and positive T_7 from Round 03 (`seven-traces.md`, especially (8), and `signed-transfer.md`, (1)). On positive integers coprime to 6 these are extended multiplicatively (G,M) or completely additively (d,F_j,T_7), exactly as in Round 06/08. We do not impose hypothetical independence of traces.

## 1. Audit of the sharp actual pivot ceiling

Take m distinct primes of an actual Round 09 cluster, including one pivot p; all pair labels obey the exact trace test and numerator cap there. Let their reduced denominators at the pivot be u_i, with u_0=1. By Round 07's exact cancellation, each u_i has support on the actual U and divides p+2. Put D=lcm_i u_i. Suppose all unordered pairs have d_B-distance ≥δ>0, where d_B(a,b)=log(lcm(a,b)/gcd(a,b))/L.

For a fixed prime exponent layer, let k be the number of denominators containing it. Its weight log u occurs once in log D and k(m−k) times in Σ_{i<j} L d_B(u_i,u_j), because a pair contributes precisely when one contains this layer and one does not. Thus, with C_m=binom(m,2)/floor(m²/4),

    D | p+2,   D supported on U,    log D ≥ C_m δ L.      (N1)

For m=2 this is exactly the large-pivot-denominator condition u≥B^δ. If C_m δ>1 no such pivot exists for large n.

For any real a>κ, the sum S_a=Σ_{D supported on U}D^-a converges by the Euler product and the definition of κ. For κ<1 choose a∈(κ,1). A pivot from (N1) is an integer p∈[B/2,B] with D|p+2 for some such D. The elementary count per D≤B+2 is O(B/D) (the +1 rounding is absorbed, even when D is almost B). Dropping every other arithmetic restriction gives

    #pivots ≤ O(B) Σ_{D≥B^(C_m δ), supported on U} D^-1
             ≤ O_a(B^(1−(1−a)C_m δ)).                   (N2)

Thus if infinitely many scales have at least B^(1−C_m δ+ε) genuine pivots for a fixed ε>0, necessarily κ≥ε/(C_m δ)>0 (let a↓κ). Under *finite* U, or even κ=0 with an infinite but exceptionally sparse U, the upper exponent is at most 1−C_m δ. This checks the exact strength of the new condition; it is stronger than merely infinitely many twin pairs. A seed construction using a fixed palette cannot yield the required extra power, because the same argument applies using that fixed support. The condition is on the number of distinct physical starting primes, not the number of shapes or possible labels.

## 2. A one-sided positive approximate transfer, using the real matrix statistic

A somewhat different sufficient target survives without exact last-trace matching. It uses an **absolute residual** positive statistic, not a difference of two histories. Let κ<1. Choose s∈(κ,1) sufficiently close to 1 that

    Σ_{u∈U} (u^(1−s)−1)/u ≤ 10^-8.

This is possible by dominated convergence, using a fixed s_0>κ to majorize the summands by u^-s_0. The genuine Round 03 signed transfer (1) then gives, for its absolute b>0 and source statistic S(p),

    Σ_{p≥5, p∉U} exp(−b S(p))/p^s ≤ 1/200.

Here one takes the increasing cutoff in that theorem; its hypothesis is satisfied at every cutoff by the displayed global sum. The same Round 03 trace theorem gives T_7(p)≥c S(p)≥0 with absolute c>0, and T_7(u)=0 for upper terminal u. Fix β≥b/c and define the positive completely multiplicative weight f(n)=exp(−β T_7(n)) on the units. Then Σ_p≥5 f(p)/p^s<∞, including the actual upper terminals since s>κ. As 0<f(p)≤1, complete multiplicativity and a convergent Euler product yield the new residual-integer conclusion

    C_s(β)=Σ_{(n,6)=1} f(n)/n^s < ∞.                    (N3)

This is a transfer from the genuine *prime* matrix power-saving theorem to a weight on the actual integer denominators of shifted pairs; it does not require those denominators to be prime or to come with a supplied palette.

Now relax the exact trace test. At any actual pivot suppose there are m shifted positive integer values within the cluster/contact geometry, with reduced denominators u_i and u_0=1, metric separation ≥δ, and T_7(u_i)≤ω(L) for all i, where ω(L)=o(L). The exact support on U is NOT assumed here. The lcm D still satisfies the divisibility and log-height bound in (N1). Since T_7 is completely additive and its values on actual primes are nonnegative, T_7(D)≤Σ_i T_7(u_i)≤m ω(L). Summing possible D by (N3) gives

    #pivots ≤ O(B) e^(β m ω(L)) Σ_{D≥B^(C_m δ)} f(D)/D
             ≤ O(C_s(β)) B^(1−(1−s)C_m δ+o(1)).         (N4)

So a no-palette positive lower supply of B^(1−o(1)) pivots with this *absolute residual T_7* property would force κ=1. This sufficient criterion is weaker in its history hypothesis than the exact full trace test, but asks for a stronger counting exponent than (N2). It is not an unweighted application of Chen. Ordinary one-sided prime density and many close traces do not supply T_7(u_i)=o(L).

The statistic is on the same actual matrices. For example, for two sign-minus roots p,q with g=gcd(p+2,q+2), u=(p+2)/g, if d(p)>7 then T_7(u)=T_7(p)−T_7(g) exactly, because the root closure has degree d(p), and additivity applies to D(p)=gu. No degree≤7 exceptional prime is silently included in this identity; alternatively the statistic is directly the one on the actual residual u. A small **difference** T_7(u)−T_7(v) is not a substitute for small positive T_7(u). The former may cancel two large positive quantities.

## 3. Large actual approximate sample without a fixed palette insertion

This is a concrete check of the strength of the missing transfer. Assume finitely many upper twin primes, their maximum T≥7. Fix constants 0<η<θ<τ. Over all genuine primes p∈(B/2,B], p≡23 mod30, count all genuine prime incidences q|p+2 with B^η<q≤B^θ. No q from the known palette is inserted, and for large B all these q are nonterminal. By the ordinary Bombieri–Vinogradov theorem in the reduced classes modulo 30q (θ<1/2), the incidence total is

    Σ_{B^η<q≤B^θ} #{p in window: p≡23(30), p≡−2(q)}
     = li((B/2,B])/φ(30) · Σ_{B^η<q≤B^θ} 1/(q−1)
        + O_A(B/L^A) ≍_{η,θ} B/L.                     (N5)

The harmonic sum tends to log(θ/η)>0 by Mertens. Each actual p has at most O_η(1) distinct such q, by their product-size bound. At each incidence put g=(p+2)/q, an actual integer coprime to 6 containing 5, in the range B^(1−θ)/2≤g≤2 B^(1−η). In particular p is nonterminal, independently of the finite-palette assumption.

Classify residual primes q inside each common-g group by their exact degree d(q), exact residue modulo Q, consecutive intervals of log q of width 1/(8Q), and exact first K traces, with

    K=floor(H/(2 log T)).

We show the number of classes is B^o(1), *without knowing or inserting the list of T's terminals*. In the actual genealogy, M(v)≤T^{d(v)} and v≤M(v). Thus any actual vertex of degree ≤K has label v≤T^K≤sqrt L. The expansion of −log G_q(t) in Round 03 is a sum of local contributions: at a nonterminal v the local series is −log(1+2e(v)t^{d(v)}/(M(v)∏_child G Child(t))); at a lower leaf it is −log(1−2t/u_v), and at an upper leaf zero. Its terms through degree K vanish for any vertex with d(v)>K. For the remaining v they depend only on the actual prime label v and its own fixed genealogy, not on where its occurrence appears. Consequently the first K traces are determined by the occurrence counts of the finitely many actual labels v≤T^K. The whole tree has at most 2d(q)−1≪L vertices (Round 03), so there are at most (CL+1)^{floor(T^K)} possible occurrence-count vectors; their log count is O(sqrt L H)=o(L). The degree, Q residue and log bin increase this by only polynomially many cells in h. All these bounds are on the actual prime histories; no claim of independence of the occurrence counts is made.

There are O(B^(1−η)) possible g and B^o(1) trace/degree/residue/log classes in each. Remove the largest residual prime of each nonempty cell (one actual incidence). This removes at most B^(1−η+o(1))=o(B/L) of the incidences in (N5). Every remaining p=gq−2 has another actual prime p'=gq'−2 with q'>q in its cell. Hence there are ≫B/L distinct physical pivots with such a partner, after dividing by O_η(1) for the multiplicity in (N5). The full gcd of the shifted values is exactly g since q,q' are distinct primes. Their reduced denominator q is ≥B^η and numerator q'≤B^θ<B^τ. Both original contact conditions are satisfied: q'−q is a multiple of Q, and Q(q'−q)/q≤Q(e^{1/(8Q)}−1)<1/2 eventually, hence Q(p'−p)≤p. The degree agrees, and the root closures of p,p' have order d(p)>K (under finite T, d(p)≥log p/log T≫L). Thus the p,p' traces match exactly through K after adding the shared g contribution. But both residual primes are nonterminal >T; by Round 07 the *full* residual trace test fails.

This constructs a density-scale positive sample for a growing **prefix** of actual traces, at power-separated denominator height, without generating primes from a supplied set of terminal factors. It is compatible with the finite-twin hypothesis; indeed that hypothesis supplies the short-prefix type bound. It is therefore not a positive sample for (N2). As a further approximation statement, the eigenvalues of each true H_q have modulus <4/7 (Round 03), so at any fixed 0<t_0≤1 the two −log G residual evaluations differ by at most

    O(L (4t_0/7)^(K+1) / [(K+1)(1−4t_0/7)]).

For each fixed A, taking t_0 sufficiently small depending on hypothetical finite T and A makes this O(L^-A); it does NOT make that estimate small at the true point t_0=1. Even exact agreement of these K initial traces and extremely close analytic evaluations at a small fixed (T-dependent) point do not force terminal residuals. In fact these approximate witnesses may be required to have large *equal positive* residual T_7. Use the s<1 and β from (N3) under finite T (so κ=0). For any dyad [U,2U], the bad prime set T_7(q)<c_1 log U with c_1=(1−s)/(2β) has cardinality O(U^{s+β c_1})=O(U^{(1+s)/2}), directly from the convergent weighted prime series. Its reciprocal sum over U≥B^η is O(B^{-η(1−s)/2}). Since all such q≤B^θ, Brun–Titchmarsh in the reduced class modulo 30q bounds their entire contribution to (N5) by ≪ (B/L) times that reciprocal sum, which is negligible. Run the same cell selection on the remaining incidences. For K≥7, pairwise prefix equality now guarantees T_7(u)=T_7(v)≥c_1(η L−O(1)) on the chosen actual pairs. Thus the prefix and difference signals can be maximally equal at the same time as their *absolute* residual occupation is of full logarithmic scale; the positive transfer criterion (N4) is genuinely different on this same supply.

The separate one-missing construction strengthens the failure all the way to m−1 residual traces using already known terminal color insertions and genuine outer prime progressions. This note does not duplicate that proof.

## 4. The exact/approximate boundary and what remains

For any residual u one has G_u(1)=u/M(u)≤1 and equality iff u is supported entirely on U. If u is not so supported then M(u)>u; both odd, so M(u)≥u+2. Thus the absolute target −log G_u(1)<log(1+2/u) is an exact terminal selector even with no full trace requirement. At u≤B^τ it would suffice to reach a uniform absolute error <log(1+2/B^τ). For a comparison of two residuals, G_u(1),G_v(1) are rationals with denominators dividing M(u),M(v), so a difference strictly smaller than 1/[M(u)M(v)] forces actual equality (then the exact coprime residual proof applies). These are actual rounding scales, not a consequence of prefix agreement at logarithmic precision.

The ordinary one-place Frobenius encoding gives no substitute: `round-02/FROBENIUS_SHIFTED_PRIME_OBSTRUCTION.md` verifies that a fixed wheel's exact rough shifted-prime predicate already needs the whole cyclotomic extension, and that relative information cannot simply be moved to square-root roughness at increasing X. Similarly the Round 03 square comparison is constant on the relevant inverse pencils and the private actual prime place measures the scalar denominator; it does not assert a positive population with low absolute residual T_7. These existing exact facts and (N3)–(N5) isolate the missing independent information: either a true one-sided residual smallness lower bound of counting exponent 1, an exact last-trace selector at the true evaluation, or another two-place prime-correlation theorem of comparable strength. The new approximate prefix population cannot be promoted by mere density or by omitting the final small coefficient.

No genuine lower bound crossing (N2) or (N4) without an input growing terminal supply was obtained. These arguments are limited to the distribution and comparison of actual shifted primes; no factor-recovery algorithm or cryptographic inference is involved.
