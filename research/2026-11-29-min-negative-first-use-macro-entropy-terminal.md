# First-use weighted macro-word entropy and an automatic relative terminal condition

2026-11-29 JST. Issue #10. Continue 055f963e, 8da7d458 and 17f15112. Instead of postulating arbitrary lists of extra displacements after a medium event, derive a uniform list/weight bound from the actual small-alphabet wall and the first occurrence of each new prime. An important extra point is charging the OLD adaptive compact pins by a congruence on the later macro label q. This permits a growing number of subsequent macro events even for the longer adaptive source of 8da7d458. Paper-level deduction from the inherited analytic source construction, not independently reviewed or Lean-verified. No M85 or twin proof.

## 1. Source, parameters and a q-marginal comparison

Use any of the twelve reverse macro rows (A,B) of 8ea7828a and the adaptive optional-pair construction of 8da7d458. Here A and B denote upper exponents of the first and second HIGH labels r,q, not the birth center. The actual second HIGH landing is z=n-q with n=qv, v prime, and height q. The earlier adaptive compact word is determined by r and the product box BEFORE q is selected. Its length k is floor(L^(1/5)) or floor(c_* L^(1/4)), where L=log R. Its gain g0, pin modulus N and local cutoff W are as in 8da7d458. Include the base pins in N, omit the largest exceptional prime there when required by that note, and write M=r N' for the actual fixed spatial progression modulus. It is independent of q within a group (r,short/long product box). The q supply in that group is at least

    c P_q / (L (log(2+k))^C),

where P_q is the short box scale. This is the earlier elementary dimension-two sieve on q and the BT removal of compact conflicts. Keep the same selected q set even when optional final roughness is omitted.

For a group write V0 for the unpadded source Euler product WITHOUT the pair z+-1. In the product n variable all source forms are n+fixed shifts, with shifts independent of q; thus on reduced residues their local counts are independent of q. A formal high factor at q may be retained, since its omission is a uniform 1+O(1/q) change. Write V_q for the product with the optional pair (through the fixed small positive cutoff 4R^eta). Both products omit the exceptional largest prime as in the inherited lower. At all unpinned primes in the actual local product, either the fixed-dimensional degree applies or the growing base has been chosen to cover primes <=C_* k+O(1), with C_* sufficiently large. In particular the old reduced bad-root count nu satisfies nu <= (ell-8)/4 outside the omitted base, upon increasing that constant if needed. The optional pair adds at most two distinct reduced roots. Its worst local survival ratio obeys

    (ell-3-nu)/(ell-1-nu)
       >= (1-1/ell)^2 [1-8(nu+1)/ell^2].

For the lower product bound the extra factors have convergent total loss bounded uniformly: sum over ell>C_*k of (2k+O(1))/ell^2 is O(1), even summing all integers. The fixed dimension above W is harmless. For the upper, two new roots really are added except at primes dividing the nonzero differences of the two new shifts from the old shifts or from zero. These differences are nonzero since q is polynomially larger than r and all compact gains. Their product has logarithm O((k+1)L). The omitted pin and exceptional primes have the same type of bound. Split their divisors at L^4 and apply Mertens below and the logarithmic product bound above. Thus uniformly

    c V0/L^2 <= V_q <= C V0 (log L)^C/L^2.                 (1)

The constants may depend on the fixed row and eta, not q or k. The same reasoning works if no exceptional character exists. Without the optional pair take V_q=V0, up to the harmless factor at q.

Define S_lambda=X_v V_q/(L phi(M)), and S_R=sum_lambda S_lambda for the chosen source variant. For each group G=(r,box), S_G=sum_{q selected} S_lambda. The above q supply, (1), and the ordinary Brun--Titchmarsh upper on a reduced q class modulo C0<=N' imply

    sum_{q selected, q=b mod C0} S_lambda
           << S_G (log L)^C/phi(C0).                       (2)

Indeed C0=R^o(1) is well below the short box scale by a fixed power; the BT upper is O(P_q/(L phi(C0))). A zero/nonunit class contains no q in the polynomial band if the modulus is a product of old compact/base primes. The ratio of the upper and lower local factors in (1) and the q-supply loss are absorbed in (log L)^C. This is a relative upper, not uniform equidistribution of the actual source. The source count >=c S_R and S_R>=R exp(-O(sqrt L)) are inherited from 8da7d458; the nonoptional variant follows by omitting the two optional tiny restrictions in its positive lower proof, leaving the same q selection. The fixed translated word can alternatively be treated by counting its O(k) old pins as free choices, since then k=o(log L). Below we use the more difficult adaptive variant.

## 2. Exact small-wall encoding and first-use charges

Fix a small constant a0>0 and choose s=floor(c0 log log L) with c0 sufficiently small. Let

    Q_s=2 prod_{3<=ell<=s prime} ell <= (log L)^a0

by the elementary Chebyshev primorial bound. A small event has label dividing Q_s. In a consecutive block consisting of small events and idle ticks, floor(x/Q_s) never changes: at an even x=Q_s m+d with 0<=d<Q_s even, a plus pin gives d>=p-1, and a minus pin gives d>=p+1. Hence the jump p-1 cannot cross the left cell boundary. The block gain is <Q_s, and at most Q_s/2 actual small firings occur in it. This is the checked small-support wall, used here for a different counting purpose.

A macro event has prime label p>s. Record a word of j macro labels and signs, together with the even gains of the j+1 intervening small blocks, each in [0,Q_s). The last block may be incomplete. The exact spatial displacement at the resulting center is

    g=sum_i (p_i-1)+sum_{i=0}^j d_i.                       (3)

No time or small-event order is needed for the spatial upper. All repeated occurrences are allowed. Start either from the second landing z, or from a specified medium event u and sign e of the optional variant, with initial additional gain u-1. In the latter case index the medium prime separately, and include its spatial pin. For any word, classify labels:
- free known symbols r,q (and u if separately indexed);
- old compact/base pins in N' (other than a separate exceptional omitted prime);
- new primes, different from every previous source pin and from the known symbols.
A new prime receives a spatial pin on v at its first occurrence. The residue is unique since the coefficient q is invertible. Repeated occurrences only impose additional restrictions; they need not be charged a second reciprocal. Include any separately indexed medium pin in the product of new primes for a total level budget.

Old pins require a different treatment because their v progression is already fixed. For ell|N', ell>J+2, where J is the maximum macro length, use the first occurrence in the word. At that source n-q minus the total preceding displacement, the number of preceding q-symbols is m<=J. The spatial congruence for sign e is

    (1+m)q = n_res - g_fixed + m + e mod ell,

where g_fixed includes the fixed non-q macro gains, the optional initial medium gain, and the listed small gains; n_res is the fixed n class at ell. The coefficient 1+m is invertible. Thus each distinct used old ell>J+2 gives one reduced q class, or an impossible class. The CRT of these conditions has modulus C0 a product of such ell, dividing N'. Equation (2) supplies weight 1/phi(C0), so the first-use weight of each charged old pin is 1/(ell-1). Old pins <=J+2 are left completely free, with at most J+2 choices. The exceptional omitted prime is treated as new if used. No charge on r is needed for the following entropy bound.

For a fixed group and fixed word, the reciprocal spatial weight of its distinct new labels is 1/P, P their product, and its old q charge is 1/phi(C0). All the signs and small gains remain part of the description. At each additional macro step, the sum of weights of possibilities not previously used is O(log L), by the prime harmonic upper up to O(R) for both new and charged old labels. Reusing an already used label contributes at most j choices, and the free known labels plus the small old pins contribute O(J+1). Consequently the sum of first-use weights of length j words is bounded by (C log L)^j for j<=J=O(log L/log log L). This is a one-step weighted recursion; it is NOT the product of a separate J^J word count and (log L)^J independent new-prime weights. Including signs, small-block gains, and summing j<=J, the total weight is

    E_J <= (J+1) Q_s [C Q_s log L]^J
        = L^(kappa(1+a0)+o(1))
    for J=floor(kappa log L/log log L).                    (4)

Product or label upper restrictions only reduce this positive sum. A separately indexed u in a fixed positive polynomial band costs sum_u 1/u=O(1). This supplies an automatic entropy budget from the actual word, rather than assuming per-tuple displacement lists.

## 3. Relative rough endpoint capacity for growing words

Fix a group and q, a word description, and any separately indexed u. Assume the product of all distinct new labels (including u) is P<=R^rho for a fixed rho with A+B+rho<1. If a terminal composite prime pin t is required below, impose A+B+rho+.5<1. All hypothetical centers here have total gain o(R) for the applications, so their neighboring integers are comparable to R. Count candidates in the v progression with modulus M P (and t if required), retaining the original unpadded rough forms. For a fixed small positive truncation power zeta, retain all compact conditions to W and truncate the fixed-dimensional source conditions to R^zeta; include the roughness of v itself. Choose zeta below the original fixed lower label exponents and all fixed source cutoffs. The old integer local product is <=C V_q M/(L phi(M)), as in 8da7d458.

If a new macro prime lies within the retained sieve interval, omit its local condition when adding its independent pin. This increases the old factor by at most exp(O(J+1)): apart from the already omitted exceptional prime, every such unpinned prime exceeds C_*k and the old root count is O(k+1), with the survival factors bounded below by a fixed positive constant. There are at most J+1 such omissions, so this loss is L^o(1). In particular it is not valid to simply treat all extra pins as larger than the truncation cutoff.

At a new terminal pair both neighbor forms are distinct from all the original source forms, including the optional pair if the displacement from z is >=4. The only optional overlaps are displacement 0 (no new form) and 2 (one new form). At unpinned primes not dividing the nonzero old-new differences or 2 the new pair adds two bad roots; the local ratio is at most (1-1/ell)^2, or one such factor for the single-new-form case. The determinant/pin product has log size O((k+1)L) and gives a loss at most (log L)^C by the L^4 split. For terminal roughness Y with 3<=Y<=R^O(1), retain the new forms through min(Y/2,R^zeta); write Y'=min(Y/2,R^zeta). The relative factor for two new forms is

    << (log L)^C/(log Y')^2.

Use the clipped Selberg integer upper with a sufficiently small fixed root level R^delta, followed by sufficiently small zeta. The normalized mean is controlled by the fixed dimension above W and O(k log W/L)=o(1) below W. The uniform per-progression remainder is R^(2delta+o(1)), by the growing reciprocal Euler moment for the old residue counts. Thus the per-word main term is bounded by

    C S_lambda exp(O(J+1)) (log L)^C
        / [P (log Y')^2],

or by an additional factor 1/t if the terminal composite least pin is required and exceeds all old/new pins. The main terms can be summed using (2), then (4) (including all compatible q classes). For the error, the number of tuples of distinct new primes with product <=R^rho is <=R^rho (C log L)^(J+1), by bounding 1 by R^rho/P and summing reciprocal primes. Assignments of repeat positions, signs, old labels (at most O(k)+O(1)), and small gains all cost R^o(1), since J=O(log L/log log L). The total number of (r,q) choices is <=R^(A+B+o(1)), and an extra near-square t costs <=R^(.5+o(1)). Thus the errors have a fixed power saving after choosing delta strictly within the level margin. This remains o(S_R) for the long adaptive source. No distribution theorem for the hypothetical continuation is used: only the integer upper in a CRT progression, the q marginal comparison, and first-use weights.

## 4. Finite twins force an early actual complexity exit

Take the OPTIONAL population, H=floor(sqrt(R)/L^B0) for fixed B0>0, and Y=H/L^C0 for any fixed C0>0. Put

    rho=.5-A-B-.0005.

For all twelve rows rho>B, and A+B+rho+.5=.9995. In a non-twin Y-rough terminal pair at least one composite neighbor gives a prime pin t in [Y,sqrt(2R+O(1))], whose reciprocal sum is O(log L/L). It is distinct from all source and new word pins because their sizes have a fixed exponent gap below .5. The two-new-form bound of Section 3 and (4) therefore give

    non-twin rough endpoints (counted as roots with any word)
        << S_R L^(-3+kappa(1+a0)+o(1)) + o(S_R).

The optional initial overlaps are handled separately: displacement 0 costs only O(S_R log L/L), and displacement 2 costs O(S_R (log L)^C/L^2). These are the only overlaps, and occur only in the empty macro word for sufficiently large R. They too are o(S_R). Choose any fixed kappa<3 and a0 sufficiently small so kappa(1+a0)<3. Example: kappa=2.8, a0=.05. Under finite twins, every candidate center in the slab neighborhood is non-twin for sufficiently large R. Thus outside o(S_R) roots, NO center encoded by <=J macro events and total distinct-new-prime product <=R^rho is Y-rough.

Apply this to the TRUE path until the first violation of either of these two restrictions. Before the exit, all old labels are <=R^(B+o(1)), all new labels <=R^rho, and the small block gains are bounded by Q_s. Thus the cumulative displacement is <=(J+1)Q_s+J R^(rho+o(1))=o(Y). Every visited center has some neighbor prime factor <Y, so the next actual event exists within 2Y ticks. The complete-block potential W<=17G/8+395/12 bounds the elapsed time of all completed events preceding the violation by o(Y). There MUST be a violation: otherwise the gain would be bounded but each event strictly decreases the even center and no infinite idle is possible. The actual first exit occurs within (2+o(1))Y ticks after the second HIGH. Up to and including that exit its height is <=q+elapsed=o(H), even if the last event is a large jump; thus it precedes first H.

This is a new forced alternative on almost every root of the SAME long adaptive source under finite twins:
- at least J+1 macro events (labels>s, repeats allowed); OR
- the product of distinct new macro primes exceeds R^rho.
Both are actual chronological violations before the near-square first height, within O(sqrt(R)/L^(B0+C0)) time for any fixed C0. The old forced buffer statement only forced a displacement L^(3-eps); this one handles polynomial displacement and compresses small blocks without guessing external offset lists. A positive proportion of actual paths attaining H before these violations would therefore suffice for infinitely many twins, without a separate cheapness hypothesis (their gain would automatically be o(H)). The missing lower remains actual ascent before complexity exit. The product can cross by several medium primes; no positive proportion of the .367 large-label branch follows. The alternative neither bounds the total gain after exit nor guarantees the new primes' distinct count is J.

## 5. Verification and status

Companion audit research/lean/negative_min_macro_word_entropy_audit.mjs @3cc6d76cf68865f2a0733e0554ef22fd1406f344, blob 9b0e0cd13deb9199d0a3f2e430e49fa9cb30a690. Executed: 5796 exact wall controls, 18 rational first-use DP inequalities through word length8, 900172 symbolic q-pin residue controls (106 degenerate small-prime cases), 37560 local factor bounds, 8976 repeat-pin and71808 nonzero clock checks, 12 exact exponent rows. Also 123 actual finite two-HIGH proxy sources, 10 medium proxy landings, 361 macro and445 small actual events,806 word displacement/height checks and14551 elapsed ticks. The finite source cutoffs are relaxed and the test does not prove the asymptotic source, roughness upper, or forced alternative. All assertions passed and pinned/live contents were checked. No new Lean compilation or independent analytic review. Main/core/siblings unchanged.
