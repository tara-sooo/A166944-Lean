# Critical-window displacement current: alternating phases, four-form capacity, and actual ancestry

2026-12-01 JST. Independent ordinary-chat research from round 15, parent 4d3ccd3779cc62ab24410ef38f5e8811335ccb7b. Target: twin-prime infinitude, not a change of the original A166944 formal conjecture. Paper derivations and executed finite arithmetic checks only; no Lean kernel check, no literature priority claim, no complete twin-prime proof. Earlier branches retained.

## 1. Exact model and critical window

For positive x in 6Z, set p(x)=min(lpf(x-1),lpf(x+1)), d(p)=p-1 for p=1 mod 6 and p+1 for p=5 mod 6. G(x)=x-d(p(x)); 0 is absorbing, with p(0)=infinity. This is the clock-reset greedy map, NOT chronological MIN. T_v is its terminal position with primes <=v allowed. Strict descent and smallest-label priority imply the nested-stage rule: after T_<p, every active source s with p(s)=p moves to

    R_p(s)=T_<p(s-d(p)),
    L_p(s)=s-d(p)-R_p(s), delta_p(s)=d(p)+L_p(s).

If R_p(s)>0 and p(R_p(s))=p, this is a repeat; otherwise it ends that tag's p-stage. Subsequent repair starts at the actual landing, no deletion, resampling, or stochastic replacement.

Take w -> infinity and X=6 floor(w^2/48), N=X/6+1, one tag at each 0,6,...,X. This is round 15's critical window Q=w^2/4, D0=floor(Q/2), up to lattice rounding. A positive T_w endpoint has both neighbors prime >w, since x+1<=X+1<w^2. Under finite twins, every tag reaches zero for sufficiently large w. Conversely any positive terminal yields a twin center >w; escaping zero along an unbounded w subsequence suffices for twin infinitude. See round 15, section 6, Eq. (14), pinned at the parent. Its conditional crossing expectation is pi/(1-2/r)*(1-b_0), where b_0 is actual terminal zero mass fraction.

## 2. Actual ancestral displacement ledger

At stage p process all active sources in descending order, merging their actual masses at R_p(s). m_p(s) is the full number of original tags reaching s before this macro-move, including tags arriving from earlier sources of this same stage. A_p is the number of tags entering the stage's active source set from the previous terminal map; A_p<=N. Each entering tag has exactly one final p move, so sum of m over final sources = A_p. Each source occurs at most once per tag; stationary tags have zero stage cost.

    D_p = sum_s m_p(s) delta_p(s).
    D = sum_{p<=w} D_p = sum_a (a-T_w(a)) = NX/2 - sum_a T_w(a).       (1)

Thus D/(NX)=1/2 under complete zero concentration. This counts every transported unit of distance, not merely sources or distinct edges. Under complete concentration no gain can be hidden in a shared suffix: it is paid with its actual ancestral multiplicity.

## 3. Exact alternating-phase constraint

Fix p>=5 and d=d(p). The p-bad sites in 6Z occupy precisely the two classes +d,-d mod 6p. Every repeat s->t=R_p(s) has positive gap delta in the classes 0,+2d,-2d mod 6p. The smallest positive possibilities in increasing order are 2d, 6p-2d, 6p (since p>=5). Set

    H_p=6p-3d = 3p+3 for p=1 mod 6, or 3p-3 for p=5 mod 6.

For a repeat with L_p(s)<H_p the only possible gap is exactly 2d; hence L=d and the phase transition is +d -> -d mod 6p. Two consecutive such short repeats are impossible. All other repeats have L>=H_p. Along any tag's p-stage, number of short repeats <= number of long repeats + 1. Summed with true mass this says

    sum_{short repeat} m <= A_p + sum_{long repeat} m.               (2)

Define B_p=sum_{s:L_p(s)>=H_p} m_p(s)L_p(s), including final repairs. Each short repeat costs 2d, and after using (2) each long repeat costs at most L+3d; final short costs at most d+H_p and final long costs L+d. Since each active tag has exactly one final move,

    D_p <= (3d+H_p) A_p + (1+3d/H_p) B_p
        = 6p A_p + (1+3d/H_p) B_p.                                 (3)

In particular every stage whose repairs all have L<H_p transports at most 6p per participating tag, regardless of merging. This is a phase constraint, not an assumption that a p-label fires only once. For p->infinity, coefficient of B_p is 2+O(1/p).

Local conductor: for the distinct labels S of any actual uninterrupted greedy segment, P_S=6 prod_{q in S} q. A downward q edge cannot cross from >=kP_S to <kP_S: at its source kP_S+h, 0<=h<d(q) would imply q|(h+-1), impossible because the first positive 6-multiple satisfying this condition is d(q). Therefore segment displacement <=P_S-6. This includes a lower repair following p, with S only its actual lower labels; L>=H_p implies P_S>=H_p+6. If all lower repairs at a stage have P_S<=H_p, they are short and (3) gives 6p A_p.

Discard p<=u=floor(sqrt(log X)): total drift through these stages is <=N P_u= o(NX), using P_u=exp(O(u)) (Chebyshev). For the remaining stages sum 6p A_p <=6N sum_{p<=w}p=O(NX/log X). Hence unconditionally

    D <= (2+o(1)) sum_{p>u} B_p + o(NX).                            (4)

Under full collapse, sum_{p>u} B_p >= (1/4-o(1)) NX = (1/2-o(1)) D. Thus asymptotically at least half the required displacement must actually come from repairs of size >=3p+-3 and local conductor >=3p+-3+6. In particular a uniform small-conductor mechanism alone cannot produce critical-window collapse. The bound is on actual distance, not just number of repaired sources.

## 4. Four-form capacity for short repeated p moves

Fix K>=1, K<=log^C X with fixed C, and an arbitrary cap M>=1. A short repeat in this section means L<=Kp and R_p(s)>0 with p(R_p(s))=p; the cutoff differs from section 3. Its gap delta<= (K+2)p and by the two phase classes there are O(K) admissible gaps for each p. If the first source were a twin center, G(s)=0, hence no repeat; thus any repeat has p<=sqrt(X+1). For each fixed admissible gap delta, s and s-delta are distinct positive 6-multiples, both with least label p. There are at most two classes s modulo 6p. On each of these progressions the four forms

    s-1, s+1, s-delta-1, s-delta+1

have no prime divisor <p. They are distinct as delta>=6. At r>=5, r != p, the four forbidden residue classes in the progression parameter are distinct except when r divides delta(delta^2-4). This is an upper bound on possible actual pairs; no claim that each pair is an actual greedy repair.

For p>=X^(1/4), use only good primes r<=z=X^(1/100), so r<p and the progression length Y is at most X/(6p)+1. The count for a squarefree modulus a of good primes has main term Y g(a), g(a)=prod_{r|a}4/r, error O(4^omega(a)). The following elementary Selberg calculation supplies a uniform upper bound. Let h(a)=prod_{r|a}4/(r-4), G(z)=sum_{a<=z}h(a) over squarefree good moduli. For the weights lambda_d supported on d<=z, lambda_1=1, use

    y_a = mu(a)h(a)/G(z),
    lambda_d g(d)=sum_{a<=z,d|a} mu(a/d)y_a.

Then y_a=sum_{a|d}lambda_d g(d), and
    sum_{d,e}lambda_d lambda_e g(lcm(d,e))
      = sum_a y_a^2/h(a)=1/G(z).
This follows by expanding 1/g(gcd(d,e))=sum_{a|gcd(d,e)}1/h(a).
The inversion formula yields |lambda_d| <= h(d)/g(d) <= d. For any survivor the sum over dividing moduli is 1; squaring and summing gives an upper bound Y/G(z)+O(z^6), since at most z^2 pairs, each weight product <=z^2 and 4^omega(lcm)<=lcm<=z^2.

To lower bound G(z), restrict its Euler product to good primes r<=z^c for a fixed sufficiently small c>0. Normalized h weights on subsets are independent inclusions with probability 4/r, and the expectation of log a is <=4 sum_{r<=z^c} log r/r <=C0 c log z <=(log z)/2 by Chebyshev. Markov keeps at least half of this product on a<=z. Mertens' estimate gives the unrestricted product >=c1 (log X)^4. The removed prime divisors of 6p delta(delta^2-4), whose nonzero absolute product argument is polynomial in X for polylog K, cost at most O((loglog X)^4): small removed primes r<=log^2 X are bounded by the Mertens product through log^2 X, while larger ones have O(log X/loglog X) count and negligible reciprocal sum. Therefore G(z) >> (log X)^4/(loglog X)^4. The remainder z^6 is absorbed into X/(p log^4 X) because p<=sqrt(X+1). Uniform per admissible gap and sign bound:

    # pairs << X (loglog X)^4/(p log^4 X).                          (5)

For p<X^(1/4), simply count at most O(X/p+1) possible sources for each gap. Multiplying by the gap <=(K+2)p and summing over O(K) gaps and the primes <=sqrt(X+1), with Chebyshev's pi(t)<<t/log t, gives

    S_K := sum_{actual short repeat (p,s)} delta_p(s)
         << K^2 X^(3/2) (loglog X)^4 / log^5 X.                    (6)

Here small primes contribute O(K^2 X^(5/4)), absorbed by the RHS. This is an unweighted distance capacity on actual repeated moves only, uniformly over the entire slab. It does not estimate their ancestral mass and does not need to assume independent residues of the two sources. Four-form upper-sieve ideas already occur in earlier lanes (e.g. round 13/14); this derivation specializes them to the two-class repeat gap and a displacement current. No external novelty claim.

## 5. Master inequality with untruncated ancestry

Define two actual nonnegative quantities

    U_K = sum_{p,s : L_p(s)>Kp} m_p(s) L_p(s),
    E_{K,M} = sum_{short repeat (p,s)} (m_p(s)-M)_+ delta_p(s).

On a long repair d+L <=(1+6/(5K)) L (p>=5). For a final short move (not a repeat) the cost is <=d+Kp and each tag has only one final move at any p. Thus their total over stages is <=N sum_{p<=w}(d+Kp)=O(NX K/log X). For short repeats split m=min(m,M)+(m-M)_+. The clipped part is bounded by M S_K using (6), but the excess is retained exactly, without deleting tags. Consequently

    D/(NX) <= O(K/log X)
          +(1+6/(5K)) U_K/(NX) + E_{K,M}/(NX)
          + O(M K^2 (loglog X)^4 /(sqrt(X) log^5 X)).              (7)

For any fixed 0<epsilon<1, take K=(log X)^epsilon and
    M=sqrt(X)(log X)^(5-3epsilon)
(round as desired). The two error terms go to zero. If all endpoints are zero, (1) forces

    (1+o(1)) U_K/(NX) + E_{K,M}/(NX) >= 1/2-o(1).                 (8)

Equivalently (since U_K<=D<=NX/2), (U_K+E)/(NX)>=1/2-o(1). This is stronger than a mere maximum-mass census: short repeats have a log^5 capacity denominator, but every excess ancestor is charged to its actual repeated distance. It does not imply that a large mass must exist if long repairs already account for the transport. Example convenient parameters K=log^(1/4) X, M=sqrt(X) log^4 X also make errors o(1) (the last error O(log^(-1/2) X (loglog X)^4)). Thus if one could bound both U and E by o(NX) on any unbounded critical sequence, (7) would prove twin infinitude. More generally any strict deficit below 1/2 on such a sequence suffices.

Arithmetic interpretation of the excess: each source s can have at most floor(M) original tags in [s,s+6(floor(M)-1)]. For integer M the remaining mass >=(m-M)_+ comes from a>=s+6M. Those tags' *actual prefixes*, with support S from the original a down to s, have P_S>=6M+6 by the conductor barrier. The excess in (8) therefore requires short repeat transport of large actual ancestral populations, including at least the excess number of high-conductor prefixes. U_K, on the other hand, charges only lower repair suffixes with actual local conductor >Kp+6. These two conditions refer to different segments and neither implies the other. This is a genuine constraint linking phase, displacement, lower repair support and ancestor mass; not a proof that the constrained configurations cannot occur.

## 6. Audits and limitations

Run node audit.mjs (or execute the same ECMAScript audit function in V8). Actual execution in this session: all 11 finite cases in audit-results.json passed. Initial controls include smaller cutoff; the critical-window-sized runs use (X,w)=(60000,693),(240000,1386),(960000,2772), all X<=w^2/8 and close to that endpoint, with several finite K/M controls. The largest square-window case (K=4,M=50) has N=160001, 152188 active macro sources, 10311 repeats, 228533 lower elementary moves, 10081 short phase repeats and 230 long phase repeats, 730 repairs L>4p. Maximum actual macro mass 357, terminal zero mass 465, D=98039376, U=3298782, E=223362. Exact integer moment, alternating mass budget, phase inequality (3), local conductor barrier, cap split and long-distance inequality checked. Terminal histogram equals independent forward dynamic recurrence on the same precomputed SPF labels; this is an independent stage-accounting check, not independent factorization. Repeated cases on the same X are controls, not independent samples. The finite audits do not test asymptotic sieve constants or infer an infinite result. Source and results exact remote readback at fa82427b37bfea4845cea5e5034f978dae14eb8e; blobs bd1d35b76fb7f403d148ab9526ef136e8a401b47 and eccb0193079baf0527a30a1fc4b977c81f6992d3.

Open: establish a noncircular strict upper bound on the combined long-repair current and excess short-repeat current in (8), e.g. by using true ancestry and local-conductor distribution in finite slabs. Counting possible short pairs alone cannot bound their arbitrary real mass; bounding only unweighted low repair lengths or full-CRT phase averages likewise does not control U_K on this small slab. Large ancestral prefixes may be common if concentration has already occurred. No Lean verification or literature search performed, no claims that (3) or (7) are literature-new. Existing original recurrence, direct-zero and other independent lanes unchanged.

Sources: prior project artifacts (read 2026-12-01 JST)
- Round 15: https://github.com/tara-sooo/A166944-Lean/blob/4d3ccd3779cc62ab24410ef38f5e8811335ccb7b/research/round15-spatial-current/README.md (critical window, conditional mass inversion and cut capacity).
- Reset greedy forest: https://github.com/tara-sooo/A166944-Lean/blob/b9032f055f83175d0fdc7be110ceda66ddc0fa04/research/record-greedy-basins/README.md (stage insertion, conductor and predecessor geometry).
- Locality continuation: https://github.com/tara-sooo/A166944-Lean/blob/b9032f055f83175d0fdc7be110ceda66ddc0fa04/research/record-greedy-basins/locality-and-compressed-words.md.
- Round 13/14: https://github.com/tara-sooo/A166944-Lean/blob/80f9879c06587740ac0faa0a8275b3d7997a6832/research/uncertified-component-rank/README.md (ancestor rank and remaining heavy inflow difficulty).


## Continuation — formation of giant ancestral groups (2026-12-01)

See [formation.md](formation.md) for the subsequent independent paper derivation: elementary receiver-tree/first-heavy exposure ledger, three-prime phase packing and separated supports, eight-form subcritical first-four discovery bound, five-form modular hyperbola first-two bound up to the square-root band, and noncircular upper bounds for single-band small-low-support ancestry. See [formation-audit.mjs](formation-audit.mjs), [formation-audit-results.json](formation-audit-results.json), [formation-hyperbola-audit.mjs](formation-hyperbola-audit.mjs), [formation-hyperbola-results.json](formation-hyperbola-results.json) for executed finite audits. Earlier displacement results above are retained unchanged. Unrestricted mixed-scale/high-conductor formation, amplification of rare receiver paths and twin infinitude remain open; no Lean verification or literature priority claim.


## Continuation — first complexity transitions across prime scales (2026-12-01)

See [first-complexity.md](first-complexity.md): unequal-scale first-two unit-tag census with a fixed base phase dictionary; six/seven-form fork sieve including exact resonance; first mixed and first-four component-union birth census; permanent marks using the base basin second moment, without clipping actual component masses; noncircular long-repair amplification bounds for compatible tags. The residual is first omitted low-label exposure and subsequent transport, not controlled by this fixed-base argument. [Executable finite audit](first-complexity-audit.mjs) and [actual results](first-complexity-results.json). All prior mathematical and audit files retained. No Lean verification or twin-prime proof.


## Continuation — adaptive conductor budgets and logarithmic veto costs (2026-12-01)

See [adaptive-discovery.md](adaptive-discovery.md): exact product-stopped discovery cylinders with weighted veto supermartingale; grouped log-band Bonferroni transfer with no fixed discovery depth; fresh-record and two-high census for variable low support across subexponential/polynomial scales; finite-family multiscale marking and residual first-conductor-overflow/medium-channel ledger. No mass cap or fixed low-prime subset; finite-slab transfer restricted to subexponential low cutoff and small actual conductor budget. Conductor-overflow and general mixed-medium current remain open, no twin proof. Executed [CRT audit](adaptive-discovery-audit.mjs), [results](adaptive-discovery-results.json), [actual slab audit](adaptive-pair-audit.mjs), [results](adaptive-pair-results.json). Earlier research retained.


## Continuation — spatially renewable budgets and projected residue information (2026-12-01)

See [spatial-renewal.md](spatial-renewal.md): correction of the previous subexponential two-high budget (A_Y=min(10^-6 log X, log Y/4)); exact local projection and TV cost of old congruence information, conditional fresh-high gap beyond traveled span; deterministic log-conductor bound for all short spatial epochs; archived conditional CRT supermartingale and separate fresh finite-slab diagnostic; spatial shadow bound o(NX) on small movement in veto-exceptional epochs for arbitrary actual ancestry and adaptive radii. One/two high local gate shadows and longer-block conductor/medium residual inequality. No bound on all ordinary renewals or large boundary jumps, no twin proof. [Executed audit](spatial-renewal-audit.mjs) and [results](spatial-renewal-results.json). Historical papers retained; adaptive-discovery.md has an appended correction notice.


## Continuation — long compatible chains and full-edge spatial shadows (2026-12-01)

See [chain-shadow.md](chain-shadow.md): positive-only high discovery tree with unique least-known repeat branch, persistent low veto supermartingale, growing-dimensional (2k rough forms) Bonferroni upper transfer uniformly on every integer subinterval, and whole-block shadows including high edges. In bands Y=exp((log X)^beta), Z=exp((log X)^gamma), gamma<=1/2, all k-high chains with short adaptive low spans (or arbitrary complete low runs below a smaller fixed cutoff) have rare full-span shadows; uniform compatible run displacement X^o(1). For 1/2<gamma<1, the analogous sparse-distinct-high block theorem forces long runs into dense local discovery blocks. Medium gaps, oversized low spans, dense blocks and polynomial high transport remain open; no twin proof. [Executed Node.js audit](chain-shadow-audit.mjs), [results](chain-shadow-results.json), remote hashes match actual files. Prior papers and correction retained.


## Continuation — mixed-scale discovery scores and averaged boundary tolls (2026-12-01)

See [mixed-scale.md](mixed-scale.md): all nonbase labels in (V,Z] admitted, per-visit roughness score and constant-weight tilted discovery tree; overlapping sieve pool with discovered pins deleted; actual distinct-product budget (rather than h log Z), uniform arbitrary-interval census and whole mixed-block shadows; ordinary high current charged to lower event counts, geometric averaging removes adjacent-upper-band boundary tolls, finite gapless subexponential hierarchy; rapid dense first-passage estimate and all-prime polynomial-scale first-life latency. No bound yet on lower-event distance toll, dense late blocks or mass-weighted polynomial interiors, no twin proof. [Executed V8 audit](mixed-scale-audit.mjs) and [results](mixed-scale-results.json), exact readback. Earlier papers retained.


## Continuation — unconditional distance-transfer recurrence and late same-prime returns (2026-12-01)

See [transport-recurrence.md](transport-recurrence.md): exact coalesced-pair and hole ledger; physical new-stage current contracts into reused lower current with coefficient tending to 1/2; first-heavy exposure and receiver-density bounds; gapless early rough terminal endpoint census; first-use distance budget; exact lifetime repeat multiplicity at the PREVIOUS source, four-form short-return capacity across all intervening scales; dyadic distance-transfer matrix with column norm O((log X)^-1/2), and residual sparse long light-to-heavy capture, late short-return excess and dense two-sided same-band return overlap. No bound strictly below half on these residuals, no twin proof. Unconditional lane only; no GRH used. [Executed V8 audit](transport-recurrence-audit.mjs) and [results](transport-recurrence-results.json), exact remote readback. Previous papers and correction retained.
