# Almost-full actual pivot mass one residual trace before the exact test

Paper argument, 2026-12-28. This is an obstruction to transferring an affirmative **pretrace** supply to the full R09 observable. It is not a construction of new upper twin primes or a lower bound on the exact-trace pivot mass.

Fix 0<τ<5/12, Q=6^n, h=Q², B=2^h, L=log B, and let S contain at least nine fixed known upper twin primes, for example the 102 checked colours. For any fixed

    0 < λ < min(τ, 1/20),     Y=B^λ,

we construct, for every sufficiently large n, at least

    B exp(−O_{S,λ}(√h)) / L² = B^{1−o(1)}             (1)

DISTINCT actual starting primes p in the original physical window (B/2,B], each with a higher true prime q in that window, such that:

* p,q≡23 mod30, Q|(q−p), Q(q−p)≤p, and their total leaf degrees d(p)=d(q)=d agree;
* p+2=g b, q+2=g c where g is the exact gcd, 5|g, and b<c are distinct nonterminal actual primes in (Y/2,Y];
* hence the reduced height is ≤Y≤B^τ, and the pivot denominators 1,b have distance log b/L=λ+o(1), at least any fixed δ<λ;
* writing j=d−d(g) for the residual leaf degree, all normalized history traces agree through order j−1, and the order j differs.

The last condition is precisely ONE residual trace short of the exact test. We also obtain this supply separately for each of the two possible signs of that first residual trace difference, and the difference is O(L/(QY))=B^(−λ+o(1)). The two sign constructions need not share an inner tuple, a trace class, or a cluster. These pairs are ALL false for the full R09 trace condition. The construction uses the fixed known colours only in the inner slopes; the reduced outer labels b,c themselves are genuinely nonterminal primes and are not products of upper twin primes. No finite upper-colour assumption is required. Its significance is that the genuine physical near-complete-trace supply can already exceed B^(1−δ+ε) for 0<ε<δ<λ, without an actual full-trace witness of this kind.

For comparison, relaxing just the last TOTAL trace (d−1) while keeping the R09 height cap does not alter the exact test at large B. Indeed the common gcd g≥(B/2)/B^τ tends to infinity, and 5|g. A positive integer with leaf degree one is one terminal prime; if also divisible by 5 it is 5, impossible here. Thus d(g)≥2 and the residual degree j≤d−2 is already completely covered by total traces through d−2. Under finite upper colours with maximum U_max, M(g)≥g and M(g)≤U_max^{d(g)} imply d(g)≫_S L; even deleting any fixed number or o(L) of final total traces does not help on that finite-colour hypothesis. The right comparison immediately before the residual cancellation is j−1, not d−2.

## 1. Auxiliary distribution for almost every LARGE prime slope

This is the new analytic ingredient permitting both prime selections at the physical heights Y and B, rather than requiring an outer window with log X≫h² as in round-07/one-missing.md.

Use the exact sharp-endpoint bound (5) of round-08/progressions.md at X=B, with its explicit formula, and the zero-density inputs stated there (in particular Klurman–Mangerel–Teräväinen, [arXiv:1909.12280](https://arxiv.org/pdf/1909.12280), Lemma 7.3). Write θ=1/1000, T=B^{1/20} for the zero height truncation. For every fixed A_0>0, there is one exceptional prime e (or 1), tending to infinity along exceptional indices, and only O_{A_0,λ}(L^{C(A_0)}) exceptional prime slopes b∈(Y/2,Y], apart from possibly b=e, such that every other prime b in that range satisfies

    ∑_{d≤B^θ,(d,e)=1}
      max_{(a,150bd)=1} sup_{I⊂[B/2,B]}
        | π(I;150bd,a) − li(I)/φ(150bd) |
       ≪ B/(b L^{A_0}).                                     (2)

Unlike the earlier estimate with a small SMOOTH common factor, b itself is a large prime. The point is that the exceptional slopes in (2) number only a fixed power of L, not Y/L^A. This is enough to select the sparse inner cluster population.

Proof: choose enough extra fixed log saving in all of the following bounds. Put m=150 b d. On their allowed range, m≤150 B^{λ+θ}; smooth endpoint errors, imprimitive prime-power changes and proper prime powers in the ψ-to-π conversion are harmless. More explicitly, after normalization by b/B, their total over d is O(L^C(B^{-1/40}+B^{λ+θ-1/2})), by the endpoint smoothing of round 08 and the prime-power error O(√B L²) per modulus. The φ reciprocal sum is O(L²/b) as there.

For a primitive ancestor conductor f|m, put d_f=f/gcd(f,150b). The same elementary divisibility argument as round08 gives

    ∑_{d≤B^θ, f|150bd} 1/φ(150bd) ≪ L²/(b d_f).

It suffices to bound, with the factor L² retained, the normalized absolute sums of B^{β−1}/(1+|γ|) over the primitive zeros, f≤150B^{λ+θ} and f|150bd. Split the conductors into those not divisible by b and those divisible by b.

* If b∤f, then f|150d and d_f=f/gcd(f,150). This is exactly the ABSOLUTE zero sum handled in the proof of (6) in round08/progressions.md with the FIXED common factor a=150 and T=B^{1/20}. Use its single exceptional prime e and exclude (d,e)>1 or b=e. The proof, with any fixed enlarged saving, bounds this part by O(L^{-A_0-4}) before the L² factor. Thus it is harmless uniformly in every b. This uses the explicit positive zero-sum proof of that estimate, not an inference from cancellation between different characters.
* If b|f, discard d_f and the height denominator, both at least one. In the total sum over b in (Y/2,Y], each f≤150B^{λ+θ} has at most O_λ(1) distinct such large prime divisors (bound the logarithm of their product). Therefore the normalized zero error, summed over all these b, is at most O_λ(L²) times

      Σ_{f≤150B^{λ+θ}} Σ_{χ mod f}^* Σ_{|γ|≤T} B^{β−1}.

  This last sum is O(1). The zeros with β<1/2 contribute O(B^{2(λ+θ)+1/20−1/2} L), which tends to zero. For β≥1/2 use the stated zero-density bound with exponent 3 (a weaker fixed exponent than 12/5+ε). The factor (R²T)^3 with R=150 B^{λ+θ} has log exponent ξ=3(2λ+2θ+1/20)<1. Grouping 1−β into bins [k/L,(k+1)/L) gives the convergent geometric majorant Σ_k exp(−k+ξ(k+1)). The harmless constant 150 is absorbed by keeping strict margin in ξ. Any real exceptional zero in this larger-conductor range is INCLUDED in the bound, counted with cost at most one; no extra uniform zero-free assumption on arbitrary b is made. Endpoints at β=1/2 can use the density bound there.

By Markov (or counting terms above a positive threshold), at most O(L^{A_0+C}) values b have normalized error from the b|f part larger than L^{-A_0}. Outside them the combined bound proves (2). All statements hold simultaneously for every residue class and every interval because the explicit formula bound and zero-sum majorant already do.

Choice λ<1/20 was deliberately conservative; no optimization is needed. The constants in the small-conductor exclusion are allowed to depend on the required logarithmic saving and may be ineffective as in round08.


## 2. A simpler direct outer AP route and its distinct exponent range

The preceding zero-density argument is useful for the explicit entire range λ<1/20 and gives an arbitrarily fixed log saving for averaged moduli, with only polylogarithmically many bad prime slopes. Only its INDIVIDUAL consequence (d=1) is actually needed in the simplified construction below. Independently, the original [Thorner–Zaman, arXiv:2108.10878v2](https://arxiv.org/pdf/2108.10878v2), Theorem 1.1 and Remark 1.3, suffice for that individual lower bound for a possibly smaller fixed λ. This alternative was developed in parallel by the arithmetic researcher.

Let q_b=150b with b a prime in (Y/2,Y]. Call b bad if the possible real exceptional zero for this modulus is >1−1/[100 log(150Y)]. There is at most one such prime b for all sufficiently large B. Indeed for two distinct large primes b,b', use McCurley's zero-free region stated on p.1 of Thorner–Zaman for their common modulus lcm(q_b,q_b')=150bb'≤150Y². Both offending zeros lie in its exceptional strip (at real height zero) because 100 exceeds the constant 13 times the asymptotic ratio log(lcm)/log(150Y). Distinct primitive real characters inducing them would contradict uniqueness of the exceptional character in that modulus. If they are the same primitive character its conductor divides gcd(q_b,q_b')=150, and the finitely many fixed-conductor zeros are bounded away from 1, again impossible for large B. This argument uses the actual exceptional character, not a separate exception independently selected for each b.

For the remaining b, either there is no exceptional zero or it satisfies β1≤1−(1/200)/log q_b eventually. Apply Remark 1.3 with c2=1/200 so the theorem may take its parameter λ_TZ=1 and θ_TZ=7/12. At intervals I⊂[B/2,B] of length comparable to B the required condition |I|/φ(q_b)≥B^(7/12+ε) holds for a fixed ε>0 and small λ. The relative error is bounded by C exp(−c/(2λ)) for large B; here C,c>0 are fixed effective constants from that theorem, since log q_b∼λ L and the remaining denominator terms are smaller order. Choose λ sufficiently small (an additional absolute effective smallness, not specified numerically) so this is less than 1/2. We obtain the uniform individual lower

    π(I;150b,a) ≫ B/(b L)                                      (2a)

for all reduced classes and the indicated long intervals, excluding at most one large prime b. The zero-density route in §1 yields (2a) for the whole explicit conservative range λ<1/20, with polylogarithmic exceptions instead of one. The direct route does not assert arbitrary log-saving relative error at a fixed nonzero λ, and it has no averaged-d conclusion here. Both are independent valid inputs for the rest of the argument.

## 3. A large genuine inner population using only individual AP estimates

We simplify the two-stage construction so that no Maynard multi-form lower theorem is needed at either stage. Use at least r≥9 known fixed colours. Let J=floor(√h), form ALL products of exactly J members of S counting repetitions. Their number is ≍_S h^((r−1)/2), their log height O_S(√h). Partition by residue mod Q and log intervals of width 1/(8Q). The log interval count is O_S(h), and there are at most Q=√h residues, so a largest cell W={w_1<...<w_N} has

    N ≫_S h^((r−4)/2) ≫ L²,     log w_i=O_S(√h),             (3)

where the last ≫ L² means N/L²→∞ since r≥9. All have equal Ω, same residue mod Q, and log spread ≤1/(8Q). With the given 102 colours this gives N≫h^49, though no sharp power of N is needed because it cancels in the final incidence count. These slopes are Y^{o(1)}, with fixed smooth support. This is a subpolynomial construction, not an assertion of uniformity for a predetermined arbitrary modulus.

Perform two SEPARATE constructions for the two inner signs e=±1. For either sign use

    x'=floor(Y/(1500 w_1)),
    g_e(t')=25(6(t'+5x')−e),
    b_i(t')=g_e(t') w_i+2e,       x'≤t'<2x'.

Thus when e=−1 the inner prime is g_− w_i−2, with g_−≡1 mod6; when e=+1 it is g_+ w_i+2, with g_+≡−1 mod6. Every prime output has sign e, is nonterminal since its genuine neighbour g_e w_i is divisible by 25, and lies in (Y/2,Y]. In the lower-sign case it is 23 mod30; in the upper-sign case 7 mod30. The forms' intercepts are reduced modulo the slopes 150w_i (check 2,3,5 and the odd primes dividing w_i). Their image intervals have length comparable to Y. Apply the INDIVIDUAL progression estimate (1) of round08/progressions.md at X=Y, with any fixed 0<σ<5/12 and fixed smoothness exponent, as the slopes are exp(O(√h))=Y^{o(1)}. Its inner exceptional prime eventually avoids S and 2,3,5. For each i we get at least c x'/L actual prime values. No simultaneous lower bound for a fixed pair of inner forms is used.

All prime outputs at one inner parameter t' have the same true leaf degree j, the same common-neighbour baseline g_e, and agree through the last-but-one normalized polynomial coefficient:

    G_{b_i}(z)=G_{g_e}(z)+2e z^j/M(b_i),
    M(b_i)=M(g_e) w_i.                                      (4)

This follows from G_{w_i}=1 (upper colours) and the equal Ω(w_i). In particular distinct prime outputs have distinct M and their trace differences begin exactly at j. The b_i differences are divisible by Q and their relative numerical spread is O(1/Q), in fact ≤(1+o(1))/(8Q).

Discard each prime output which is a bad outer prime slope from §1 (including e_excep if applicable); alternatively use §2's at-most-one exceptional slope. A fixed bad prime can occur at most once for each of the N increasing inner forms, so only O(N L^C) inner prime incidences are removed. This is negligible compared with the inner sum ≥c x' N/L, since x'≥Y exp(−O(√h)). We are discarding bad incidences, not demanding that each t' avoid every bad prime. This distinction permits using the whole large cloud.

For each inner parameter t' let k(t') be its number of good distinct prime outputs. We have

    Σ_{t'} k(t') ≫ x' N/L.

Choose a sufficiently large fixed constant C_0, using the outer AP lower constant in the next step, and retain just t' for which k(t')≥C_0 L. The discarded contribution is ≤C_0 L x', negligible by (3). Thus the retained sum is still

    Σ_{retained t'} k(t') ≫ x' N/L.                          (5)

This argument uses first moments only; no independence of the inner prime events, no second moment or Maynard theorem is required. The retained individual inner tuples might contain different numbers of primes and use different colours in their common internal g_e, which is permitted. Within each tuple (4) is an exact common-degree relation.

## 4. The outer actual primes at B: every success except the maximum is a pivot

For a retained t', sort its k distinct good inner primes b_1<...<b_k. Set

    x=floor(B/(1500 b_1)),
    A_e(t)=25(6(t+5x)+e),       x≤t<2x,
    p_i(t)=A_e(t)b_i−2.

The e-dependent sign is essential: A_e≡e mod6 and e(b_i)=e, so A_e b_i≡1 mod6 and p_i is lower sign. For the lower inner cohort (e=−1), A_e uses the MINUS sign, while for the upper cohort it uses the PLUS sign. Every p_i≡23 mod30. The image intervals lie in (B/2,B] (between 0.6−o(1) and 0.7+o(1) times B) by the uniform small log spread. The slopes a_i=150b_i have reduced intercepts (as in the inner case, reduction modulo 2,3,5,b_i suffices). The individual good outer progression estimate §1 at d=1, or §2 in its smaller λ range, gives at least c x/L true prime outputs for each i. This uses a different progression for every b_i, but only an unconditional lower for its own reduced class. No simultaneous prime tuple theorem is invoked.

At each outer t, every successful prime p_i except the numerically largest successful one is a genuine starting prime with a higher successful q. If z(t) is the number of successful outer forms, the number of these pivot incidences is at least z(t)−1 (also valid if z=0). Hence summing over t and choosing C_0 in §3 larger than 2/c gives, for this inner tuple,

    Σ_t (z(t)−1)_+ ≥ Σ_t z(t)−x ≫ x k/L ≍ (B/Y) k/L.        (6)

For each such pivot choose any higher successful target, and let b<c denote their corresponding inner primes. These are actual distinct primes, so the exact common gcd of the two shifted outer values is g=A_e(t), irrespective of whether A_e is also divisible by b or c. The reduced residual ratio is c/b, both ≤Y≤B^τ, and the common-start denominator is b≥Y/2. Thus d_B(1,b)≥λ−O(1/L), as required. Q divides their difference already in the inner tuple and hence Q divides the outer gap. Their relative gap is sufficiently small for Q(q−p)≤p, using the 1/(8Q) log spread and the harmless additive shift. All other R09 prime, sign, height, contact and leaf-degree conditions hold.

The two outer normalized polynomials are

    G_p(z)=G_A(z)G_b(z)−2z^d/M(p),
    G_q(z)=G_A(z)G_c(z)−2z^d/M(q),      d=d(A)+j>j.

Use (4). The first differing coefficient is at residual degree j and is nonzero; normalized trace equality through j−1 follows by taking the formal logarithm. More precisely, for the increasing order b<c and hence w_b<w_c,

    F_j(p)−F_j(q) = −2 e j (1/M(b)−1/M(c)),
    0 < |F_j(p)−F_j(q)| ≪ L/(QY) = B^(−λ+o(1)).             (7)

For the bound, M(b)≥b≥Y/2, M(c)/M(b)=w_c/w_b=1+O(1/Q), and j≪log b≪L by the elementary leaf-height bound (e.g. 4^{d(b)}≤b−1 from round06). Thus the first residual difference is positive in the lower-inner-sign construction and negative in the upper-inner-sign construction. Both are true values at the same relative physical resolution, not a model of cancellation between independent copies. We do not assert simultaneous abundance of both signs in the same outer trace class, cluster, or one fixed inner tuple.

## 5. Remove all pivot incidence multiplicity

By (5)–(6), the total pivot incidence count for EITHER construction separately is

    ≫ (B/Y) x' N/L².

A fixed physical start p can occur in at most O_λ(N) incidences: its selected inner prime denominator b divides p+2 and is in (Y/2,Y], so there are O_λ(1) choices for b. For each such b there are at most N possible inner parameters t' giving that output, since each inner affine form is injective. At a fixed inner parameter, the sorted good tuple and its outer x are fixed; the outer t is uniquely determined by A_e(t)=(p+2)/b. Each pivot is counted once at that outer parameter (one target may be chosen). Thus division gives at least

    ≫ (B/Y) x'/L² ≫ B exp(−O_S(√h))/L²

DISTINCT actual starting primes, proving (1). This uses no hidden independence across inner or outer populations. The subpolynomial height of the inner product cloud, not a fixed B^γ loss, yields B^{1−o(1)}.

## Scope

Take any δ<λ and e.g. ε=δ/2 in the proposed physical pivot-mass threshold for two points. Equation (1) beats B^(1−δ+ε) by an enormous margin for the actual ONE-RESIDUAL-TRACE-RELAXED observable, with no new upper colours. Every counted witness, however, fails the next trace exactly and its reduced residual label consists of nonterminal prime factors. It gives no lower bound on the full observable P_2(δ), whose exact-trace cancellation forces upper-prime support. By (7) even allowing the covered trace list plus a very small absolute error B^(−λ+o(1)) in the next one still admits a false population of either sign separately.

The construction also does not extend the denominator separation to three or more points by taking more outer successes with these residual prime slopes: at a fixed pivot b the reduced denominator from every distinct residual prime target is the SAME b, so those denominator profiles are not separated from each other. The quantified counter-supply is deliberately for two points, the smallest threshold in the proposed criterion.

Thus the missing transfer is specifically across the final RESIDUAL trace, after the common-gcd degree is removed. Individual prime distribution at two real scales, under either of the two explicitly stated outer AP inputs, already yields a huge actual false population one step before it, not a proof of the exact lower bound.

## 6. Sharper explicit roughness range for the individual-only construction

After the simplification to individual AP lower bounds, the mean-over-d assertion of §1 is no longer necessary for the pivot supply. The SAME primitive zero-density method gives a wider explicit range when used just at the moduli 150b. Consequently (1) and (7), with the same proof, hold for every fixed

    0<λ<min(τ, 5/24),       Y=B^λ.                            (8)

In particular the reduced false denominators and numerators here are actual nonterminal primes of size B^λ in this wider range. The complete shifted outer values are NOT polynomially rough, since their common gcd has the prescribed 5 factor. The earlier §1 remains a valid stronger average estimate in its stated smaller λ range, not an averaged estimate up to (8).

To prove the claimed individual input, use the sharp-endpoint explicit-formula method of round08/progressions.md §3 for modulus q_b=150b, b prime in (Y/2,Y]. Given λ<5/24, choose fixed ν,ε>0 so that

    (2λ+ν)(12/5+ε)<1,       2λ+ν<1/2.

Use truncation height B^ν and transition width B^(−ν/2). Separate characters modulo q_b according to whether their primitive ancestor conductor f is divisible by b.

The f not divisible by b part has f|150, a fixed finite conductor list. For those primitive characters the usual fixed-modulus prime number theorem (including the zeta principal main term) bounds the error uniformly in every interval in [B/2,B] by B exp(−c√L), or any required fixed inverse logarithmic power. The same estimate for the smooth endpoint weights follows by partial summation and their bounded variation. Inducing these characters to modulus q_b changes only prime powers dividing q_b and costs O(L²). Thus their contribution after character orthogonality and endpoint bracketing is harmless uniformly in b, with the common main |I|/φ(q_b). There is no growing-conductor exception to exclude in this part.

The remaining primitive conductors satisfy b|f|150b. Normalize the high-conductor zero error by b/B. The factor b/φ(q_b) is bounded absolutely. Summing this high-conductor error over all prime slopes b in the indicated range counts any fixed such f at most ONCE for large B, since f≤150Y and two different primes both >Y/2 have product >150Y. Drop the height denominator (≥1). The total is bounded by a constant times

    Σ_{f≤150Y} Σ_{χ mod f}^* Σ_{|γ|≤B^ν} B^{β−1} = O(1).

For β≥1/2 this is the same geometric bin argument as in §1, now using the exponent 12/5+ε of the original primitive log-free density theorem, so the strict inequality above is exactly the required condition. For β<1/2 use the bound O(Y² B^ν L) on the total number of zeros and multiply by B^-1/2. Smoothing, vertical-tail, induction and proper prime-power errors are negligible uniformly for each b: the normalized proper prime-power term is O(B^{λ−1/2}L^C), and the smoothing term is O(B^(-ν/2)). We may bound them per b rather than summing them over all b.

It follows that, for every fixed A_0>0, after excluding at most O(L^{A_0+C}) prime slopes, every other b in (Y/2,Y] satisfies uniformly over all reduced classes and I⊂[B/2,B],

    |π(I;150b,a)−li(I)/φ(150b)| ≪ B/(b L^{A_0}).

Indeed the normalized sum of the ONLY nonuniform high-conductor errors is O(1), so Markov at L^{-A_0} suffices; the finite-conductor and deterministic terms are uniformly smaller. Partial summation converts the ψ estimate to this weaker stated π scale. Unlike §1 no special excluded modulus e is needed here. The inner construction still uses the round08 smooth individual result independently at Y; the polylogarithmically many bad outer prime slopes cost negligible inner incidences exactly as in §3.

All later steps use only this last individual estimate and remain unchanged. The direct Thorner–Zaman route in §2 is an independent simpler alternative for a small effective λ. The wider explicit exponent (8) comes from the primitive-family zero-density theorem, not from assuming a uniform relative asymptotic for all prime moduli of that size.

## 7. Full allowed interior height range, using global density only to exclude rare near-one zeros

There is a further improvement to the individual-only input: one need not sum the weighted errors over EVERY high-conductor zero as in §6. The global primitive density theorem is used only to remove slopes with a zero in a very thin near-one strip; the fixed-modulus density theorem of Thorner–Zaman then controls the remaining errors. This permits every fixed

    0<λ<τ<5/12,         Y=B^λ,                                (9)

in the actual two-stage construction. The entire height cap may thus be approached from inside, not just λ<5/24. Again this is an individual progression result outside polylogarithmically many bad prime slopes, not a uniform theorem for all such moduli.

Keep q_b=150b, b prime in (Y/2,Y]. Choose fixed ν,ε>0 sufficiently small that

    (λ+ν)(12/5+ε)<1,      λ+ν<1/2,

and T=B^ν. Write H=log L. Fix a large constant D_1>0, depending on the desired log saving. Declare b bad if some primitive ancestor conductor f with b|f|q_b has a nontrivial zero

    β≥1−D_1 H/L,         |γ|≤T.

By the GLOBAL primitive-family zero-density estimate of Klurman–Mangerel–Teräväinen (the original Lemma 7.3 used in round08/progressions.md),

    Σ_{f≤150Y} Σ_{χ mod f}^* N_χ(1−D_1 H/L,T)
       ≪ ((150Y)² T)^((12/5+ε)D_1 H/L)
       ≪ L^{C_{D_1,λ,ν,ε}}.

Every such large primitive conductor f dividing q_b determines at most one b in (Y/2,Y] for large Y. Thus at most a fixed power of L slopes are declared bad. Crucially there is NO condition (2λ+ν)(12/5+ε)<1 on this counting step: the strip width contains H/L, so the result is polynomial in L even at λ near 5/12.

For a good b, all high primitive conductor zeros lie outside the removed strip. Their inducing characters occur among characters modulo q_b; induction preserves their nontrivial zeros. Apply the FIXED-MODULUS density theorem of [Thorner–Zaman, arXiv:2108.10878v2, Thm2.1](https://arxiv.org/pdf/2108.10878v2), which states

    N_{q_b}(α,T) ≪_ε (q_b T)^((12/5+ε)(1−α)).

This is over all characters modulo q_b, not over a global family of moduli. The count of high ancestor zeros is bounded by this same nonnegative sum. For β≥1/2, bin 1−β in intervals of width 1/L as before. All such zeros have bin index ≥D_1 H−1. A fixed ξ'<1 can be chosen with (log(q_b T)/L)(12/5+ε)≤ξ' for all large B, uniformly in b. The weighted absolute zero error of these characters is therefore at most

    O( Σ_{k≥D_1 H−1} exp(−k+ξ'(k+1)) )
          = O(L^{−D_1(1−ξ')}).

For β<1/2 the total per-modulus zero count is O(q_b T log(q_b T)), giving O(B^{λ+ν−1/2}L), negligible. The primitive ancestors with b∤f have f|150 and are handled separately by the fixed-conductor PNT, as in §6; they need not obey the removed-strip condition. The smoothed explicit formula, conversion to primes and endpoint rounding are identical to §6.

Take D_1 large enough for any prescribed fixed log saving A_0. We obtain once more

    |π(I;150b,a)−li(I)/φ(150b)| ≪ B/(b L^{A_0})

uniformly over reduced classes and I⊂[B/2,B], except at O(L^C) bad large prime slopes. This time it holds throughout (9). The excluded set can depend on A_0,λ,B. There is no further exceptional modulus in d here, since only d=1 is used. Neither a log-saving averaged modulus estimate at the taller height nor an assertion for an arbitrary prescribed prime slope follows.

The rest of §§3–5 is unchanged. In particular for any chosen separation δ<τ, take δ<λ<τ. On each separate inner-sign cohort the almost-full B^(1−o(1)) physical pivot mass fails the next residual trace, with actual residual primes of size B^λ and the corresponding trace gap at most O(L/(Q B^λ)). This makes the false-population diagnosis valid at any fixed interior height/separation of the original R09 two-point cap, not only an arbitrarily tiny one.
