# R88: growing exact ordinary allocations on the true centered raw matching

This is a positive extension of R85 arithmetic's relative raw cancellation with fixed many marked ordinary primes. On the same strict small-row cells, one may retain the ENTIRE actual low ordinary factorization, with growing numbers of slots, their exact multiplicities, forbidden extra low factors, and coupled coefficients on both endpoints. Only O(log log log x) highest ordinary bands must be left outside this result, though those bands contain almost all the ordinary logarithmic height. The result does NOT replace the complete residual ordinary arithmetic or a true opposite-prime indicator.

## 1. Primary slot geometry and actual determinant

We use the actual R85 raw matching and genuine row discrepancy, not a synthetic graph or an enlarged independent endpoint measure. See arithmetic R85, relative-raw-matching-pruning-and-marked-row-orthogonality.md, sections 1--2, in particular its true relative pruning (4) and row class estimate (5).

The original ordinary geometry is in OpenAI/math, *Prime Predecessors with an Even Number of Prime Factors* (pinned commit 0364b3e06d1c3b91010358658966a9ae79491f15), build/sections/04-weights.tex, equations wt:geometry--wt:definition, and 05-type-ii.tex, equations ti:allocation-invariant, ti:slot-frequencies, ti:separated-bilinear, ti:coefficient-bounds and ti:cauchy. Directly rereading these primary files:

* every ordinary band Q_j contains r0 labelled prime slots, where r0 is fixed, j=0,...,j_x, j_x=O(H), H=log log x. The prime logarithms satisfy c1 s_j<=log p<=c2 s_j, s_j=s'2^-j L, L=log x, and V_{Q,j}=sum_{p in Q_j}1/p is bounded above and below by fixed positive constants uniformly;
* repetitions ARE permitted. The coefficient of a fixed complete ordinary multiset is the product of reciprocal factorials of prime exponents. For each fixed allocation branch, distributing the labelled slots and inserting their separated Mellin phases costs at most (r0!)^(j_x+1)=L^C in absolute coefficient size. In the square there are the analogous two copies;
* the designated ordinary slot lies in a fixed index j_** of positive fixed-polynomial height, and all actual group primes go into h, not e. The Cauchy upper majorant in ti:cauchy removes a_e and beta_n: the post-Cauchy e variable therefore no longer carries its full original ordinary support. Our theorem can retain a prescribed actual low e-profile as an additional explicit test, but does not assert that the entire original e coefficient survived Cauchy.

For R85 fix the genuine raw shared group-prime product D_g and displacement K D_g, K=3k, k=sj, s the selected squarefree pin and j of fixed log-power size. Write Q=2|k|s, Q_s for the root modulus and lambda for the common unit row label as in R85. All these fixed high-pin moduli and D_g are x^o(1). On the actual edge let

    N'=N+K D_g,   N/D_g=m_0 h,   N'/D_g=m_1 h',
    e=(m_0-m_1)/(2k),    n=(2eh+3)/m_1.

The real positivity and size cutoffs, including integrality of e,n, are those of R85, with the appropriate reverse orientation. The physical height is X=x^{1+o(1)}, the row height is U, and we impose the strict upper condition from R85

    U^4 <= X x^-eta,            eta>0 fixed.                        (1)

Both row labels have all prime factors greater than x^sigma, with sigma>0 fixed; they remain in the actual rough row support and fixed-ratio dyads. The signed row alpha is the genuine power-centered R85 input: uniformly for reduced progressions of polynomially bounded modulus M and every subinterval of its row dyad,

    |sum_{m in I, m=a mod M} alpha_m/m| <= x^-c L^C                 (2)

for a fixed c>0. In particular this is not the original merely log-modulus hypothesis without the additional actual centering/GRH law used in R85. All ordinary phases already retained in R85 and its fixed-log derivative bounds for smooth row/root weights are allowed. We only consider the retained terms for which those assumptions hold, not an unproved superlog-relative bound on the original untruncated Fourier tails.

## 2. Growing exact low profile theorem

Fix B>4 and let

    Z0=L/H^B,
    j0=min{j:c2 s_j<=Z0},
    z0=exp(c2 s_{j0}),   J_low={j>=j0}.

For large x, c2 s_{j0} lies between Z0/2 and Z0. This gap-aligned cutoff does not cut through any ordinary band: the preceding band starts above c2 s_{j0}, since 2c1>c2.

The set J_low has all but O(log H) ordinary band indices. We prove arbitrarily strong logarithmic signed cancellation at the same relative scale X/phi(Q), on the R85 surviving actual raw matching, with the following additional tests and coefficients retained:

* for each e,h,h', and each j in J_low, keep its full actual ordinary prime multiset with nonnegative multiplicities totaling at most r0 per variable per band. One may impose any specified counts and splits amongst the variables, including the original two h/h' copies of an allocation branch. Coupled count restrictions are allowed; no probabilistic independence of the two copies is assumed;
* require absence of every other prime <=z0 outside the group palette and the exceptional primes considered below, including primes NOT in the selected ordinary bands. For eligible low ordinary primes, the chosen multiplicities are exact, not just divisibility marks. This statement may instead omit some of the absence tests;
* retain any bounded joint function (absolute value <=L^C) of these exact low multisets, including all their actual labelled-slot coefficients/phases, reciprocal factorial weights and allocation counts. It may also depend on the bounded periodic residues permitted by R85 and on the exceptional low valuations specified below. Smooth row/root weights retain the R85 derivative bounds. The higher ordinary profile not pinned in R85 is NOT an additional arbitrary coefficient on the arithmetic h,h' in this theorem.

More precisely the signed sum of all these retained raw pairings is

    O_D( X L^-D / phi(Q))          for every fixed D>0,              (3)

under the same superlog Q requirement to invoke R85 matching pruning. Before pruning the signed estimate holds on the full raw occurrence sum as in R85. It may also be combined with the fixed moderate polynomial-height genuine marks already allowed in R85 section 2, as long as their strict row and root modulus margins remain: the new factors below cost only x^o(1) in modulus and fixed logarithmic powers in harmonic summation. We first give the proof without those extra high marks.

The number of highest skipped indices is bounded explicitly by the geometric law:

    #{j not in J_low} <= log_2(c2 s' H^B)+O(1) = O(log H).

The total possible log product of all specified ordinary slots in the three variables is

    <= 3 r0 sum_{j in J_low} c2 s_j = O(Z0).                        (4)

Thus even though the number of actual low slots grows like H, their combined modulus budget is subpower. The specified factor lists are actual individual genuine prime factors, not independent model marks.

## 3. Exact prime literals and the exceptional periodic part

Let R_bad be the product of the distinct primes dividing 2k Q_s. (If any further fixed low periodic modulus is used in R85, include its primes and take the appropriate powers in the already permitted periodic factor.) Work with R85's group palette pruned at the primes dividing K. We continue to leave the whole group palette to its original raw group law: there is no new claim forcing e to be free of every group prime. In particular an original group prime dividing K is not secretly reintroduced by our ordinary tests.

For a low prime p outside the group palette and outside R_bad, p is a unit in the physical shared product D_g and in both real rows. The following conditions are literal determinant conditions:

    p^a | e   iff   m_0=m_1 mod p^a,
    p^b | h   iff   N=0 mod p^b,
    p^d | h'  iff   N=-K D_g mod p^d.                               (5)

Because p does not divide K D_g, simultaneous positive valuations in h and h' are impossible. In contrast, a prime common to e and one of h,h' is PERMITTED by these local conditions: its row and root progression factors are distinct. This handles repeated primes and joint allocation correctly without an unwarranted squarefree assumption. Inconsistent choices of positive lists give zero.

For each p outside those exceptional sets, choose nonnegative valuation exponents a,b,d from the permitted actual finite multisets (all zero if the prime is not selected). Impose the positive divisibility conditions of (5), and forbid the three one-step higher-power literals

    p^{a+1}|e,   p^{b+1}|h,   p^{d+1}|h'.                           (6)

Positive valuations at p are capped by r0 because of the selected band counts; outside the ordinary palette the exponent is zero. Each forbidden literal, if added as a POSITIVE test in inclusion-exclusion, increases exactly one row or root progression modulus by p. The only simultaneous root overlap h,h' at the same p is inconsistent. This is why the actual positive cost of a set of extra literals is the product of their reciprocal prime factors, even when the same prime occurs in the e and h lists.

At the exceptional low primes dividing R_bad, do NOT enumerate positive prime lists with a hypothetical harmonic density. Instead take a periodic residue test with modulus

    R0 = rad(2k Q_s)^(r0+1)

times any original merged low periodic powers needed. To read h,h' valuations capped at r0+1, N and N' residues modulo the relevant p powers suffice, since p is a row and D_g unit after the palette pruning. At e, integrality division by 2k requires row residues modulo 2|k| R0 (then e modulo R0 is known). This is exactly the merged row partition with modulus lcm(Q,2|k| R0) in R85. We can therefore impose all compatible multiplicity counts (or prescribed zeros outside ordinary bands) and their coefficient values at these exceptional primes as a bounded periodic test on the real endpoints and row residues. R0=x^o(1), all its primes are below the row roughness threshold, and the nonexceptional selected primes are coprime to it. The original high and group-active congruences are kept in their merged form rather than paid twice. If an incompatible exceptional residue configuration occurs it contributes zero.

For a fixed nonexceptional positive list, write

    P_e=prod p^{a},          P_h=prod p^{b+d}.

They may share primes across the two products; each contributes in its respective row or root modulus. By (4) both products have logarithm O(Z0). The exceptional periodic test supplies, without enumerating extra prime choices, the remaining exact profile information at the primes in R_bad. Together these give full low non-group factorization exactly on each of the three variables after the forbidden events (6) are removed.

## 4. Uniform relative budgets for simultaneous growing literals

We spell out why the fixed-prime-mark restriction of R85 can be removed for this low range. Let a term include the selected positive lists and at most R further forbidden literals, temporarily imposed positively. Write P_e^*,P_h^* for the enlarged products on the two types of moduli. Take R comparable to H^2. The combined prime logarithm is bounded by

    log(P_e^* P_h^*) <= O(Z0) + R Z0 = O(L/H^(B-2))=o(L).          (7)

Thus both the long root capacity and row-centering capacity of R85 hold with fixed power slack. Additional group-damping and parity expansions in R85 continue to have subpower moduli and disjoint low ordinary factors. They do not require a bound on the number R of the latter, only the retained total modulus slack and coprimality; we keep the group's actual weights/signs using the same conditional CRT expectation as there.

For clarity, fix the group active congruence configuration with root modulus A_act and fix the root residue v mod Q_s and common lambda. Fix the actual row m_1. The common label fixes the other row class mod Q. The e literals in (5)--(6) prescribe m_0 in exactly one further class mod P_e^*, given m_1, compatibly merged with the exceptional moduli. Since these moduli are x^o(1) and m_0 has polynomial height U, the positive harmonic upper for that row is O(L^C/(Q P_e^*)); the corresponding m_1 class has upper O(L^C/Q). Every actual row prime exceeds x^sigma, so all added row residues are units.

The root CRT on N then has modulus

    lcm(Q_s,R0) m_0 m_1 P_h^* A_act,

when periodic residues have been split, with incompatible conditions deleted and the existing overlaps merged. Its main density, ignoring the bounded exceptional periodic test for an upper bound, is X/(Q_s m_0 m_1 P_h^* A_act). Distinct actual positions have coprime row prime supports: a common prime >x^sigma would divide K D_g=x^o(1). The root count has free length with fixed power slack by (1) and (7). Splitting and then summing all exceptional residue classes does not multiply this positive density by their number: the classes partition the same underlying row and root progressions. Retaining actual group dampings and signs in the main, or dropping them for a positive upper, proceeds as in R85. Sum over root residues and common lambda, contributing at most Q_s Q before the above reciprocal factors; sum the group-active densities using their original harmonic normalizer. We obtain the following key uniform absolute upper per fixed nonexceptional literal configuration:

    C X L^C/(phi(Q) P_e^* P_h^*),                                 (8)

with only the original fixed-log coefficient costs. The same bound applies to its unsigned mass before pruning. It is not O(X L^C) with the pin factor omitted. This is the relative budget needed for the growing Bonferroni expansion.

All progression rounding terms in this extension are negligible even absolutely at the required relative scale. In addition to the existing subpower group and residue costs in R85, the new selected and negative-tuple choices have total number x^o(1): encode the three products, each x^o(1) by (7), and possible ordered slot labels/patterns (at most exp(O(H^2 log H))). The exceptional modulus and its enumerated residue partitions are x^o(1) as well. For the two row choices there are at most O(U^2) possibilities. The root CRT rounding after summing over these extra configurations thus fits U^2 x^o(1)=o(X/phi(Q) L^-D) for every fixed D by (1). The group expansion stays within its existing analogous power margin. For its non-rounding factorial omission, square-removal, and conditional expectation errors, use the same relative positive active densities as in R85, now with 1/(P_e^* P_h^*) included. Their absolute harmonic sums over the new configurations will be only fixed-log powers, as shown below.

For the signed main, fix the actual other row m_1, compatible root and row residues, and group configuration. After root CRT averaging, the main root density has no dependence on the variable row m_0 except its factor 1/m_0 and the integrated smooth weight from R85. The selected list's low coefficients are fixed, including factorial weights and its bounded phases; exceptional coefficients are fixed on their periodic residues. Apply (2) to the merged m_0 class, whose modulus is x^o(1) in the present proof. Smooth partial summation has the R85 fixed-log variation cost. Excluding m_0 sharing a prime divisor with m_1 does not spoil this signed row step: for each of the boundedly many rough primes p|m_1 the elementary harmonic upper in the class intersected with p|m_0 is O(1/(Mp)+1/U), a power-small fraction relative to 1/M because p>x^sigma and M=x^o(1). The signed row saving x^-c in (2) is power-small relative to 1/M and still so after all x^o residue-partition costs. The other actual row coefficient is never assumed centered in this step. Thus every expanded signed main term has a fixed-power saving at the reciprocal scale (8). The group expectation/rounding errors have arbitrary-log relative size at that same reciprocal scale.

This argument explains the uniformity in the number of new pins: signed costs depend on their TOTAL modulus (7); positive costs depend on the harmonic product (8). A large unnormalized number of configurations is not silently multiplied by an arbitrary-log error.

## 5. Positive Bonferroni gap and full exact low weight

Fix the chosen low positive lists and exceptional periodic test. Let B_bad be the number of forbidden literals (6) that actually occur at primes not excepted. The exact low profile is the positive pin indicator times 1_{B_bad=0}. Write R for an even integer of order H^2. The ordinary even Bonferroni polynomial

    U_R = sum_{i<=R} (-1)^i binom(B_bad,i)

is a nonnegative upper bound for 1_{B_bad=0}, and its gap from the exact indicator is bounded pointwise by binom(B_bad,R) (the difference from the preceding odd truncation). This is applied to the positive error; we do not move a signed row coefficient through an inequality.

By (5)--(6), adjoining a collection of i extra literals increases P_e P_h by the product of their i primes, counting each occurrence in its own variable. Inconsistent literal sets vanish. The sum of available reciprocal literal costs, including all non-group primes <=z0 and one literal per variable, is at most

    3 sum_{p<=z0} 1/p << H.

Thus (8), summed over R-literal extra configurations, bounds the absolute gap for the fixed lists by

    (X L^C/(phi(Q) P_e P_h)) (C H)^R/R!.                            (9)

This is smaller than every prescribed inverse log power at the SAME reciprocal scale. The all-degree-at-most-R absolute coefficient expansion has the corresponding harmonic sum at most exp(C H)=L^C. The even Bonferroni coefficients are +/-1 per subset of distinct literals; if terms yield identical moduli they may be summed with possible repetitions accounted for by this absolute subset bound, not by asserting a pointwise coefficient sup. This also covers the case where a prime is tested in both variables e and h. For positive pins the number and arity per band are fixed, but their total number grows O(H); for negatives the degree grows H^2. Both the harmonic estimate and modulus estimate (7) are needed.

Now sum over the actual selected ordinary multisets. For each band each variable has at most r0 slots; sum over the ordered prime choices to bound the unnormalized reciprocal products. Even allowing repetitions this costs at most sum_{ell=0}^{r0} (sum_{p in Q_j}1/p)^ell per variable. Across the O(H) bands the product is L^C by their uniform harmonic masses. Overlap of an e-prime and an h-prime is paid twice in its appropriate reciprocal products; overlap of h and h' at nonexceptional p is incompatible. Label assignments, allocations and original factorial weights from section 1 cost at most fixed logarithmic powers, uniformly for all chosen bounded joint low-list functions. There is no enumeration of exceptional prime divisors of K with fictitious reciprocal costs; their valuation data were handled by the bounded periodic restriction. A fixed additional polynomial-height pin configuration permitted by R85 merely multiplies these harmonic sums by its already valid reciprocal costs and does not alter (7).

The positive gap (9), the signed estimate of section 4 on all retained expansion terms, and the absolute harmonic subset and list sums just established prove (3) on the true raw pairing. On each actual root, a bounded joint coefficient of its exact low multiset contributes only its one real multiset's value (or at most the original L^C ordered-slot multiplicity); thus its physical weight still obeys the divisor-power bounds of R85 section 1. Applying its matching-pruning bound (4) with superlog Q changes the signed total by O_D(X L^-D/phi(Q)). This proves (3) also on the same isolated two-position true matching, not on an unrelated graph.

One may encode exact LOW original ordinary counts without enforcing a fixed predetermined split: sum the finitely many count/slot patterns per band, with total L^C number of patterns, or include their joint decision in the bounded coefficient. The argument does not assume that the two actual endpoint ordinary tuples are independent or that their low factors can be replaced by a model distribution. It evaluates the exact physical low profile via real residue conditions.

## 6. Precise remaining ordinary and prime obstruction

The new result retains an increasing number of bands, actual repeated prime powers, two-endpoint coupled allocations and the absence of unwanted low factors. But it only retains the low height budget of (4), plus the fixed moderate-mark reserve already available in R85. The O(log H) highest bands carry nearly all the ordinary log-height, so omitting them is not a small change to the ordinary arithmetic.

There is an exact capacity reason not to pin the entire ordinary profiles as in (5). In the raw small-row geometry, h,h' have height X/U up to subpower factors (including the shared group product). The original group parts are subpower in the retained actual group expansion, so full ordinary factors h_*,h'_* of supported endpoints also have those log-heights. Their nonexceptional primes on opposite positions cannot be common, since such primes would divide K D_g; removing the low/group/exceptional subpower factors changes only subpower height. Pinning all of BOTH genuine ordinary parts in the root modulus would therefore have

    log([h_*,h'_*]) = 2 log X - 2 log U + o(L),
    m_0 m_1 [h_*,h'_*] = X^(2+o(1)).

The free root progression length is then X^(-1+o(1)), not a positive power. Even pinning the full ordinary h_* of one endpoint makes m_0m_1 h_* have size X U x^o(1), beyond the root height. These are statements about conditioning on these actual complete products, not generic norm estimates. Conversely, conditioning on the entire ordinary e (which is all ordinary in the original allocation) makes the row modulus 2|k|e comparable in log-height to U in the original adaptive e range, since e=U x^o(1). Fixing the EXACT value of e and the other row m_1 determines the remaining row m_0 uniquely. Long progression centering of that single row is not justified by (2). The original Cauchy step makes e unrestricted; a full e-profile cannot be recovered just by an additional pointwise sign argument.

One can condition on fewer high slots or redesign the switching, but then there remain genuine high residual arithmetic conditions, including the true opposite-prime mask if one seeks the final prime-pair comparison. Here such conditions are not assumed to be periodic, independent, or a smooth weight multiplying the signed row. The above loss does not disprove other complete-profile methods; it identifies why the direct long-root CRT and centered-row AP method cannot simply condition on everything.

The contribution of R88 is the simultaneous growing exact LOW allocation theorem (3) on the same real relative isolated matching. The remaining high log-height and true-prime residuals, the nonraw graph terms and the full untruncated relative tail are still separate. No twin-prime or Collatz conjecture conclusion is asserted.
