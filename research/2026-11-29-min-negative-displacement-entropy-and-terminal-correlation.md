# HIGH displacement entropy, multi-height quiet-site correlation and a terminal weighted criterion

2026-11-29 JST, Issue #10. Base db58b9bdbcb9db136ba70e5a15c45342ec8285ca. User requests sustained actual HIGH upward transport, use results in subsequent arguments, change methods if blocked, then unconditional twins, independent verification and Lean if feasible. This checkpoint changes from chronological word enumeration to displacement-indexed correlation. It proves a uniform four-form upper with averaged singular-factor control, applies it to arbitrary-depth actual connectors, composes with the existing complete-block potential at multiple first heights, and inserts a near-square composite pin to obtain a new weighted sufficient criterion. It is a paper-level argument with finite algebra/trajectory audit, not a lower on long-range upward transport, M85, 4.85 or twin infinitude. No new external literature beyond standard upper fundamental lemma and Brun–Titchmarsh; the prior notes cited below give the sieve setup. No Lean or independent specialist review.

## 1. Uniform displacement correlation from a polynomial HIGH source

Write L=log R. Fix 0<a<c<1/2, delta>0. Consider actual canonical roots A in [R,2R], 6|A, with first isolated HIGH winner r prime in [R^a,R^c]. Use the existing parametrization:
    A=ru-s, x0=A-r+1=r(u-1)+c_s, h0=r+b_s,
    (s,c_s,b_s)=(+1,0,0) or (-1,2,3).
Here u=(A+s)/r is odd and u,ru-2s are R^delta-rough (delta can be reduced to any positive fixed exponent). Both are positive and comparable to R/r or R respectively. The actual first-event and HIGH assumptions are needed for later dynamical applications, but can be dropped for the following upper. This also covers an inherited fixed-prefix source if its anchor parameter has exactly this parametrization and its two source forms are rough; the count of canonical roots then requires an injective or bounded-multiplicity map to these anchor pairs. We use first HIGH roots directly.

For even g>=0 with g<=R/4, let y=x0-g. For Q>=3 with Q<=R, count source pairs whose endpoint y has both neighbors Q-rough. Rough means no prime factor less than Q; changing strictness at the cutoff is harmless by taking half the sifting cutoff. The following bound is uniform in g,Q:
    N(g,Q) <<_{a,c,delta} R / [L^2 (log Q)^2].                 (1)
No bound on the number, order or size of intervening events is assumed. Indeed we do not require reachability for this upper.

For fixed r,g,s the four forms in u are
    u, ru-2s, ru-r+c_s-g-1, ru-r+c_s-g+1.                    (2)
The interval for u has length O(R/r); all forms are positive on it when y>=R/2, which holds for large R under the stated g restriction. Sift the source pair through z=R^epsilon, and terminal pair through z'=min(Q/2,z), with epsilon>0 a sufficiently small fixed number less than a,delta. For primes ell<=z not dividing 2r, the first two forms have distinct roots, and the two terminal forms have distinct roots. At ell<=z' all four roots are distinct except possibly at divisors of
    P(r,g)=(r+g-3)(r+g-1)(r+g+1).
This follows by replacing u by ru in the first form modulo ell and taking all pairwise differences of shifts in (2). Both signs give the same P. No zero factor for large R, and |P|<=R^O(1). Discard ell<=5 and primes dividing P in the four-root range for an upper, keeping the ordinary two source roots if desired. The local product for the retained sieving conditions is
    V << L^(-2)(log Q)^(-2) S(r,g),
    S(r,g)=prod_(ell|P,ell>=7)(1+C/ell),                      (3)
for an absolute fixed C (e.g. 10). Here log z' comparable to log Q up to constants, and the Mertens products of 2 and 4 roots give the two log factors. Uniform dimension at most four, including after discarded primes, so the ordinary fundamental-lemma upper at level D=R^eta, eta<1-c and epsilon sufficiently small relative to eta, has expected mass O(V), coefficients bounded by one. This is the same ordinary upper setup as the small-prime part of 2026-11-29-min-negative-ascending-high-and-terminal-sieve.md §2 (Ford notes Thm3.6). Exact CRT remainder per d is O(4^omega(d)), summed O(D L^3). Thus for each r the count is
    O(R/(r L^2(log Q)^2) S(r,g) + D L^3).
Take epsilon also small enough that ell<r throughout. No prime-tuple distribution assumption or distribution for the actual dynamics.

Crucially S need not be replaced by its worst-case loglog loss. Uniformly in g,
    sum_(R^a<=r<=R^c, r prime) S(r,g)/r << 1.                (4)
Proof: primes ell>L^2 dividing P contribute factor 1+o(1) uniformly, since log|P|=O(L), their number is O(L/log L), and each reciprocal <=L^-2. Expand the product over ell<=L^2 as a sum over squarefree d with coefficient C^omega(d)/d. Terms d>R^(a/2) have uniform total o(1) even without requiring d|P: Rankin at 1/4 bounds their sum by
    R^(-a/8) prod_(ell<=L²)(1+C/ell^(3/4))
    <= exp(-aL/8+O_C(sqrt L)).
For d<=R^(a/2), d|P(r,g) allows at most 3^omega(d) residue classes for r modulo d. Any nonreduced class contains no r in our interval because r>d. On dyadic [X,2X], X>=R^a/2, Brun–Titchmarsh in each reduced class gives O_a(X/(phi(d)L)) primes (log(X/d)>>L); sum reciprocal r per dyadic box O(3^omega(d)/(phi(d)L)). O(L) boxes give O(3^omega(d)/phi(d)). Therefore the averaged product is bounded by the convergent Euler product
    sum_squarefree_d (3C)^omega(d)/(d phi(d)).
This proves (4). Summing (3) and the remainder over at most O(R^c) primes r proves (1), since eta+c<1. The bound holds also for any subset of sources, and g can be chosen from any prescribed set independent of the source (not necessarily a contiguous range). A single g can correspond to arbitrary trajectories and arbitrary number of elapsed ticks.

## 2. Apply the correlation to actual elapsed-time and first-height transport

Use the certified paper-level mod2310 bound from 2026-11-28-min-negative-mod2310-and-single-cap-gain-record.md §1, for a contiguous completed block:
    W <= 17G/8+395/12.
For a suffix starting at a HIGH landing, let elapsed T, total suffix gain G, final idle I=T-W. Then I>=T-17G/8-395/12. Every odd prime factor q of either current neighbor satisfies 2q>I (unless I=0, the conclusion is trivial), because the next eligible time from the last completed event is <=2q and no event has occurred during the idle. If no completed suffix event, the HIGH anchor itself is the initial event. Thus for T polynomial and G<=D=o(T), the terminal site is Q-rough with Q=T/5 for all large R. Apply (1) and sum over even g<=D:
    # actual HIGH roots with G_T<=D
       << R(D+1)/[L²(log T)^2],                             (5)
as long as T=o(R), D<=R/4 and the source and endpoint remain in the slab. More generally for arbitrary prescribed displacement set S, if G_T<=kappa T with fixed kappa<8/17, use Q=constant*T and replace D+1 by |S|. In particular for T=R^t, any density-scale source cohort has o(R/L²) roots with gain o(L²), and any positive-density family of low-gain quiet endpoints requires Omega(L²) different displacements. This extends the short-word rigidity argument at 8db7e6d to unbounded chronological depth for displacement-restricted families; it does not claim a gain upper, nor exclude gain of polynomial size.

For a first-height interval from h0 to H>h0, exact age is T=H-h0+G/2. Hence
    I >= H-h0 - 13G/8 -395/12.                              (6)
For G<=.6(H-h0), I>=(H-h0)/40-O(1). If H=R^theta, theta>c, then both terminal neighbors are Q-rough for Q=H/100 for all large R. Equation (1) therefore bounds any specified g fiber of this low-cost upward transport by O(R/L^4), and any displacement set S by O(R |S|/L^4). The source h0 may vary with r. The same result applies at the first H only if the trajectory actually reaches it; (6) is not a proof of reaching it. When H is below an earlier prefire record, no first-H assertion is made. With theta>c the initial isolated firing preheight is O(R^c)<H.

## 3. Multistage composition: a joint displacement alphabet

Fix m before R->infinity, first-height targets H_j with H_1>>R^c, H_j-H_(j-1)>=R^tau for a fixed tau>0 (H_0=h0). All heights O(sqrt R) and consider actual paths reaching all heights with interval gain G_j-G_(j-1)<=.6(H_j-H_(j-1)), G_0=0. Each interval can start inside an idle run, not necessarily at a firing. The partial wait before its first firing is bounded by that firing's FULL wait; apply the same completed-block potential to the full first wait and all subsequent completed waits. If no firing in interval, its elapsed time is all idle. Consequently (6) holds for the final idle within each interval, with G replaced by incremental gain and h0 by starting height. Every terminal y_j=x0-G_j has neighbors R^(tau/2)-rough for large R. This composes the dynamics without reinitializing clocks or assuming any independence.

For a prescribed tuple g=(g_1,...,g_m), let
    B(g)={-g_j-1,-g_j+1 : 1<=j<=m}, k=|B(g)|.
Repeated quiet sites add no constraints, and centers differing by 2 share one neighbor. In addition to the two source forms, the k distinct endpoint forms ru-r+c_s+b, b in B(g), are rough at a common fixed polynomial cutoff. Since all gains nonnegative and r large, no endpoint form coincides with either source form. The uniform dimension is k+2. Define
    P0(g)=prod_(b<b', b,b' in B(g)) |b-b'|,
    S0(g)=prod_(ell|P0,ell>2m+4)(1+C_m/ell).
Empty products are 1. At primes ell>2m+4 outside divisors of P0, 2r and the cross source/endpoint differences there are k+2 distinct roots. The cross differences are nonzero linear functions of r with unit leading coefficient; there are at most 2k of them. Apply the same upper fundamental lemma, and average their singular-factor product over r exactly as (4), replacing 3 by 2k, with a fixed C_m. The factors depending only on displacement differences remain in S0. This proves
    N(g) <<_m R S0(g)/L^(k+2).                              (7)
The implicit constants also depend on fixed source/cutoff exponents. Uniformly for g_j<=R/4, S0(g) <<_m (log L)^(C_m) by the same split at L². For any set of tuples with all m sites pairwise separated by >=4, k=2m, so positive density-scale transport requires
    sum_(g in tuple set) S0(g) >> L^(2m).
In particular the tuple set must have size at least a constant times L^(2m)/(log L)^(C_m). This is a joint entropy requirement for successive genuine quiet sites, not a multiplication of independent survival probabilities. Stationary stretches are deliberately counted only once. The argument does not supply enough such tuples or a positive path count.

## 4. Near-square terminal pin and weighted sufficient criterion

Let H=floor(sqrt R/L^B) for a fixed B>0, and suppose an actual first-H endpoint satisfies G<=.6(H-h0). By (6) the endpoint neighbors are Q-rough, Q=H/100, eventually; all are in [R/2,2R+1]. If not twins, choose a composite side y+e, e=+1 or -1, and its least prime q. Necessarily
    Q<=q<=sqrt(2R+1), q != r.
Since q and r are polynomial and a<c<1/2, pin q|ru-r+c_s-g+e; it selects one residue u0 modulo q. Put u=u0+q v. The four forms to sieve are
    u, ru-2s, (ru-r+c_s-g+e)/q, ru-r+c_s-g-e.
All are positive and rough through a sufficiently small fixed polynomial cutoff; for the divided form use the fact that the original side is Q-rough and the quotient is >1. At primes below r,q the roots are exactly the same as (2) after invertible change of variable. Thus the identical singular factor S(r,g) applies; no extra determinant loss from q. The interval length is O(R/(rq)+1). Here rq<=R^(c+1/2+o(1))=o(R), so the +1 is absorbed. The per-(r,q) upper is
    O(R S(r,g)/(rq L^4)+D L^3)
with eta chosen smaller than 1/2-c. Sum over r,q; the total CRT error O(R^(c+1/2+eta+o(1))) is negligible compared with R/L^5. By (4) and the elementary dyadic Chebyshev bound
    sum_(Q<=q<=sqrt(2R+1), q prime) 1/q <<_B log L/L,
we get, uniformly in g,
    N_non-twin(g) <<_B R log L/L^5.                          (8)
This bounds roots (not just distinct endpoints); if both sides composite, counting both overcounts harmlessly. It is a source-conditioned refinement of the ordinary terminal cap O(R log L/L^3) for a FIXED displacement. It is not uniformly stronger after summing arbitrarily many displacements.

Apply (8) to any deterministic nonnegative weights w_R(g), independent of the actual source, with finite W_R=sum_(g even,0<=g<=R/4) w_R(g)>0. If actual first-H low-cost HIGH roots on an unbounded sequence of R satisfy
    sum_selected roots w_R(G) / W_R
          = omega(R log L/L^5),                            (9)
then there are infinitely many twin primes: otherwise all selected terminal sites are non-twins for all sufficiently large R, contradicting (8) and the weighted sum. This does not require pairwise disjoint histories or distinct terminal sites because (8) counts anchor pairs, and actual roots inject into them for the original first HIGH source. The condition remains sufficient if the normalized lower has unbounded limsup relative to R log L/L^5. An indicator of a single displacement fiber gives threshold O(R log L/L^5), vs usual global terminal bound O(R log L/L^3); |S| fibers have threshold O(R|S|log L/L^5). A summable weight has W_R=O(1), but the decay of the weights must be included in any proposed lower. No such lower is proved. For |S| much larger than L² the existing unrestricted cap may be better when distinct actual sites can be certified; the two bounds count different objects.

The same q pin can be combined with (7), taking the final interval height difference comparable to H, giving for each tuple non-twin source count
    <<_m R S0(g) log L / L^(k+3).
If positive terminal weighted mass ever becomes available on several quiet sites, this is a second new sufficient route, with no multiplication of actual survival probabilities.

## 5. Remaining obstacle and next direction

The result rules out obtaining density-scale long quiet transport from a small fixed displacement alphabet, even with arbitrarily deep chronological paths. It reduces a possible direct twin criterion to a quantitative correlation of ACTUAL trajectories and displacement fibers. The gain branch of the existing polynomial stopped-HIGH theorem remains uncontrolled, and the density-scale source families do not yet have a lower at any new larger polynomial first height. The fixed-prefix/simultaneous-progression constructions through .3066 and unrestricted static .3381 are not improved here. M85 H=R^.4 with distinct actual first-H sites and total gain<=4H is still open, as is the stronger low-cost near-square transport. Do not infer a lower by treating the upper sieve as an independence model. Next investigate an actual height-section transition lower at a displacement band of width >=L², or a way of controlling the gain branch using the joint quiet-site cost; for the near-square weighted route, seek a genuinely occupied displacement fiber with size larger than (8). This checkpoint does not reach 4.85.

## 6. Audit and provenance

- Audit research/lean/negative_min_high_displacement_terminal_audit.mjs at b9735de7025718d884c6b4619848e76c197abae9, blob 48bbd0c0986ae65d186465c87dfacc1e7df23860, executed as ECMAScript before commit, exact pinned and branch readback. Run with node. 21,522 raw residue checks (3,590 nontrivial collisions), 129,132 CRT/divided-form root-count checks. Finite slabs R=12,000,48,000,192,000,768,000; relaxed proxy label and roughness cutoffs, 15,455 actual isolated HIGH first sources, 14,863 first-height hits with positive idle, 327,008 actual completed suffix events, 11,107,771 elapsed suffix ticks aggregated, 7,156 low incremental gain hits, 4,336 rough composite-side incidences and 4,330 q!=r actual pins. All final assertions passed; these are finite arithmetic/dynamics controls, not a proof or numerical estimate of the asymptotic upper or lower. Actual event waits computed directly from least factor calendars, no claim of independently rerunning mod2310 certificate.
- Prior results reused: 2026-11-28-min-negative-polynomial-stopped-high-and-record-ladders.md @f3a08290b, 2026-11-28-min-negative-mod2310-and-single-cap-gain-record.md @c0e45b0e, 2026-11-29-min-negative-ascending-high-and-terminal-sieve.md @8db7e6d, 2026-11-29-min-negative-squarefree-prefix-simultaneous-progressions.md @db58b9b.
- Standard Brun–Titchmarsh, Chebyshev, Mertens and ordinary upper fundamental lemma; no new large-modulus distribution input, no claim of literature novelty. No independent specialist review, no new Lean build, core/main/siblings untouched.
