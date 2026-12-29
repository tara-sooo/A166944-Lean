# R89: one complete actual ordinary endpoint by switching a genuine free prime slot

This is a new relative signed raw subcase after R88. In a strict very-small-row subrange of R85, we can keep **the entire original ordinary profile of one actual endpoint**, including its highest bands, and the whole growing exact low profile of the opposite endpoint. The proof leaves one original genuine polynomial-height prime slot free and counts it by the one-prime GRH progression estimate. It does not fix both full endpoint products in the root CRT, and it does not impose an actual second prime condition on the free slot. The other endpoint's complete higher ordinary profile and the true opposite-prime extraction remain unresolved.

## 1. Original coefficient, strict range and literal switch

Use the R85 actual raw single-pin edge notation and assumptions, and R88's exact low profile conditions. In particular

    N'=N+K D_g,   N/D_g=m_0 h,   N'/D_g=m_1 h',
    e=(m_0-m_1)/(2k),    n=(2eh+3)/m_1,     K=3k.

D_g is the genuine shared group label product; Q=2|k|s and Q_s are the merged original high pin and root residue moduli. The common unit label lambda and the actual root residue v modulo Q_s fix the two reduced row classes modulo Q. All these high-pin/mark moduli and D_g have subpower height, in the R85 superlog-Q range. The two actual row factors m_0,m_1~U have all prime factors >x^sigma for fixed sigma>0. Retain the strict small-row capacity U^4<=X x^-eta of R85 and its actual signed row estimate

    |sum_{m in I, m=a mod M} alpha_m/m| <= x^-c L^C                (1)

on reduced row classes of polynomially bounded modulus and all subintervals, with c>0 fixed. We use the same genuine centered alpha and the same allowed smooth row/root weights, with log-coordinate derivatives bounded by fixed powers of L. Here X is the physical-position height of a fixed shared-product cell, X=x^{1+o(1)}. The retained actual Fourier terms, not their unresolved untruncated high-pin tails, are the objects compared.

The source h coefficient is precisely the original separated labelled-slot branch coefficient, re-expanded in its actual prime slots. The primary source is #011, OpenAI/math, pinned commit 0364b3e06d1c3b91010358658966a9ae79491f15, build/sections/04-weights.tex (wt:geometry--wt:definition) and 05-type-ii.tex (ti:slot-frequencies, ti:separated-bilinear, ti:coefficient-bounds). Each ordinary band Q_j has r0 fixed labelled slots, repetitions permitted, with fixed band masses and factorial normalizations. Each slot has a phase r^{it} with |t|<=L^C in the retained Fourier terms. The designated slot in the original H(h_*) coefficient is a fixed distinct labelled slot of a fixed positive polynomial-height band. An ARBITRARY bounded coefficient on a free high prime r would not suffice for the proof below.

Put tau0=c1 s'>0, eta0=c2 s'<1/4, so the Q_0 primes lie in [x^tau0,x^eta0]. Impose the additional very-small-row margin

    U<=x^(tau0/2-epsilon),       epsilon>0 fixed.                  (2)

There is a nonempty original Type II subrange when its lower row exponent b_* is below tau0/2 with a fixed margin. No claim is made if that subrange is empty in a particular parameter choice. On an actual surviving allocation branch e<=U x^o(1)<x^tau0, so no Q_0 prime can have been assigned to e. In the original linear sum, branches assigning any Q_0 slot to e have zero e coefficient on this height range; they need not be included before Cauchy. Thus choose one of the existing labelled Q_0 slots on h as the free prime r. This is not an added mark or a new prime factor outside the original profile. In particular the designated smaller slot is retained among the other factors. Write

    h=A r,   A=A_ord A_P,   r in Q_0 genuine prime,

where A_ord is the actual product of ALL other ordinary slots of h, and A_P is its actual group-prime-supported part. Keep A_ord's full labelled tuple and bounded phase factors and keep A_P literally. Repeated primes between A_ord and r are permissible, as in the original labelled-slot expansion. The free r phase is a fixed-log frequency. The source h high ordinary profile, not just the existence of the factors as divisors, is now exact.

The other endpoint is determined by the actual relation

    h'=(m_0 A r+K)/m_1,    N=D_g m_0 A r.                         (3)

On that h' endpoint we retain all the growing exact low non-group factor profile of R88 (including repetitions, count restrictions and forbidden extra factors), and optionally R88's low e profile as an additional test. As in R88, the original Cauchy step removed the full outer a_e; the e-profile test is optional, not a claim of retaining its full original coefficient. The low cutoff is gap aligned,

    log z0 asymp L/H^B,       H=log L, B>4 fixed.

We also allow R85's moderate extra genuine prime divisibility marks on h' if their product P_high obeys the stronger free-prime budget U P_high<=x^(tau0/2-epsilon); their primes are below the fixed row roughness threshold and disjoint from the appropriate original group/high-pin moduli. Any extra e marks must retain the R85 signed-row centering margin. We give the proof with P_high=1 and mention the effect of that reserve. Higher ordinary factors of h' are NOT simultaneously tested to make its entire original profile.

Claim: the signed sum of this complete-one-endpoint, low-profile-other raw test is

    O_D( X L^-D / phi(Q))             for every fixed D>0,          (4)

on the actual raw occurrences, and also after the precise R85 matching deletion. It has the full superlog-relative normalization, conditional on the very-small-row margin (2) and the actual row input (1).

## 2. What becomes a free-r progression

Fix A, its actual slot assignment, both actual rows, and the common-label parameters. Any compatible row m_1 is coprime to m_0 A: a shared prime would divide K in (3), but a row prime exceeds x^sigma while K=x^o(1). Thus integrality of h' in (3) is exactly the reduced class

    r=-K (m_0 A)^(-1) mod m_1.                                    (5)

In the actual source unit sector N is coprime to s; a source factor A or D_g not unit there is incompatible and discarded. Given v=N mod Q_s, the root condition N=D_g m_0 A r fixes a further reduced class modulo Q_s. Its exact same moduli, and the original common-label row restrictions modulo Q, are retained. These are genuine congruences, not a replacement of the common label by its separate margins.

The e literals in R88 depend only on the row difference divided by 2k. For p outside the exceptional primes of 2k Q_s and original group palette, p^a|e is precisely m_0=m_1 mod p^a. Its one-step higher-power exclusion has the same row-progression meaning as R88.

On h' the low ordinary literal for a nonexceptional prime p is as follows. If p|A then h' is automatically a unit modulo p, because p does not divide K and the row m_1 is a unit. Positive h' valuations are then incompatible and absence is automatic. Otherwise p^b|h' requires the reduced residue class

    r=-K (m_0 A)^(-1) mod p^b.                                   (6)

For precisions below the fixed row roughness threshold all such p are coprime to m_1. Replacing a fixed positive valuation by the next power therefore multiplies its progression modulus by p. Since r is now a TRUE PRIME, the positive density in a new reduced class mod p^b is 1/phi(p^b), NOT 1/p^b. Each new prime restriction costs 1/(p-1), while a conditional one-step lift of an already selected prime costs exactly 1/p. Both have the required harmonic upper estimates. Literal sets are merged prime by prime; any incompatible set gives zero. All valuations at low exceptional primes dividing 2k Q_s are read in the same finite periodic cap as R88: r residues are also partitioned, in their reduced classes, modulo rad(2k Q_s)^(r0+1) and any original permitted low powers. Row residues are taken modulo the common lcm with 2|k| times this residue modulus. This treats divisibility after dividing by 2k, instead of dropping the exceptional local lift.

The source group-prime-supported part A_P is now fixed, and N's group-valuations and raw source mark incidence are known exactly from D_g A_P (the rows and Q_0 prime are group-free). Retain their original damping, parity, and ordered mark lists. For the target position N'=D_g(m_0 A r+K), group primes dividing D_g are already present in that physical position; their extra valuations, if tested, are lifts on the inner form. Group primes not dividing D_g which divide A_P cannot hit the target inner form, since the group palette was pruned at primes dividing K. The remaining target group primes impose the same reduced r-residue of (6) (using their relevant lift for an already present shared prime). No new independence of source and target group memberships is assumed.

Thus every compatible finite collection of positive target and low literal conditions, and every permitted fixed ordinary residue split, yields a true-prime progression for r of modulus

    M_r = m_1 times factors of subpower height,                    (7)

with coprimality/overlap handled by the displayed actual CRT and the original group palette. Its non-row factors include Q_s, the target-active/low-literal prime powers and the periodic residue cap. In the optional fixed moderate target-mark version there is also P_high, with the stricter budget in section 1. The expanded low literals and actual group hit lists below do not use a modulus depending on a supposed independent second prime.

## 3. True prime slot summation at the relative scale

For fixed A,D_g, nonzero smooth support forces the free prime to have dyadic height

    R = X/(D_g A U),       R~r>=c x^tau0.

Only choices of A with such a compatible r-scale need be considered. We use Dirichlet GRH as the external one-prime input already allowed in R85/R52; in the project this is the public Dedekind ERH specialization of OpenAI/math #384, not a new local Lean replay. For a reduced residue modulo M_r and an interval within [cR,CR], the ordinary explicit formula and partial summation give prime count with main (1/phi(M_r)) integral dr/log r and error O(sqrt R L^C). Multiplying by r^{it}, |t|<=L^C, and the R85 actual smooth row/root cutoffs costs another fixed log power in that error. The estimate also holds for any intersected subinterval of the fixed original Q_0 band. Under (2),(7),

    phi(M_r) L / sqrt R <= x^(-epsilon+o(1)).

Hence this absolute error is fixed-power-small relative to the reference FULL main scale R/(phi(M_r)log R); we do not assert relative error against an arbitrarily tiny partial-interval or signed oscillatory main.

For each fixed positive literal configuration, summing this reference model density over the actual rows and labels has the required scale. Indeed for fixed v,lambda the row m_1 has count at most O(U/Q) up to fixed logs, while the row m_0, given m_1 and additional e-pin product P_e, has at most O(U/(Q P_e)). The prime-r progression contains the m_1 modulus, whose phi is comparable to m_1 because its prime factors have fixed polynomial lower bound. Its root-class and target-group/ordinary factors give the other reciprocal densities. Denote by P_h' the product of the actual target ordinary prime powers imposed, and by A_t the product of additional target group-prime constraints beyond the forced shared ones. Their Euler corrections p/(p-1) are at most fixed log powers over the sets in use. Thus, before summing A,D_g and active target lists, the positive label-aggregated reference main is bounded by

    X L^C/(phi(Q) D_g A P_e P_h' A_t).                             (8)

The root residue and common-label choices cost at most Q_s times Q and cancel those factors from the two row classes and the r progression. If extra periodic residues have been split, summing their positive densities gives the original progression density, not their number times that density. This uses the partition by reduced r and row residues. The phi(Q) form of (8) is at the same relative scale as R85/R88. For signed estimates we may sum a subpower number of residue partitions, absorbed by the fixed power saving.

Here is the analytic error accounting for retaining exact LOW factors on h'. Use precisely R88's positive selected lists and the degree O(H^2) even Bonferroni gap and expansion for unwanted extra valuations/primes, except now the target r congruences have their correct reduced-class densities (6). The summed hazard is O(H), with 1/(p-1) in place of 1/p where appropriate. If a low prime also appears in an e test, its contribution is a separate row modulus, so the absolute upper is still their product. Prime factors already present in A are treated as forced impossibilities/units as above. Higher-power tests on a selected prime cost an extra 1/p. All positive and negative literal powers together have product exp(O(L/H^(B-2)))=x^o(1); the absolute subset weights sum to exp(O(H))=L^C; the degree-H^2 gap is superlogarithmically small relative to (8). In counting these positive errors one uses the uniform upper progression estimate of this section, justified by the strict ordinary GRH free-prime margin, not a hypothetical uniform law of model primes at both ends.

The target group damping and parity may likewise be retained in their actual conditional CRT expectation. To detail the change from R85: the source group data are fixed by A_P and D_g. List the target's additional group-root hits on the still available primes (those capable of satisfying the inner congruence). The harmonic sum of their reduced-residue probabilities is O(H), as all group primes are from the original groups. Explicitly fixing a hit list makes the target mark coefficients/damping and its squarefree parity constants. The conditions of no other hit are consecutive Bonferroni truncations in the remaining reduced-prime congruences. Hit lists longer than a sufficiently large multiple of H^2 have positive factorial tail by the same subset upper estimate. These expansions have subpower modulus (group primes have log size at most L^(2/5)) and fixed-log harmonic normalizer. For an active or shared target prime, an extra valuation beyond the prescribed positive one costs at most 1/(p-1); at a fresh prime an unwanted square costs O(1/p^2). The sum of these square penalties is superlogarithmically small since all group primes are >=exp(L^(1/10)). The physical shared factors D_g are not counted again as fresh target pin density. Any source extra exponent is known exactly, not simulated by this target estimate. This justifies the same signed-target conditional CRT averaging and arbitrary-log relative errors as R85, with the appropriate prime-AP local factors; alternatively retain the same superlog-negligible target-square deletion there. No lower bound for a possibly vanishing signed group expectation is needed.

All error estimates are weighted by (8) for each literal configuration, and their harmonic sums have fixed log costs. In particular one does not sum an absolute sqrt R error over a polynomial number of fixed A choices without their reciprocal normalizer: the ratio to the reference prime AP density is power-small uniformly in each A (log R at least tau0 L+O(1)), prior to summing A.

## 4. Actual row centering after the free-prime main

It remains to cancel the main, not just to match positive densities. For fixed A, D_g, actual other row m_1, common label, and compatible periodic row/r residues, the prime AP denominator phi(M_r) is independent of the variable m_0. The exact class r=-K/(m_0 A) mod m_1 may change with m_0, but it is a reduced class for every coprime admissible row. Its main density is the same. For the other low/periodic congruences, reduced-class compatibility and the actual coefficients are fixed once their subpower row/r residues are fixed. The label modulo Q already specifies the m_0 class, and any low e pins impose further row classes as in R88. The group conditional expectation for the target is evaluated on these same fixed residues, so its CRT main does not depend on any unrecorded m_0 residue.

The real prime-r main includes an integral of the form

    1/phi(M_r) * integral_{r in fixed Q0 band}
                    r^{it} W(m_0,m_1,D_g m_0 A r/X) dr/log r,

where W denotes the retained actual smooth size factors (and the known phases/normalizations). Fixing A fixes R=X/(D_g A U). After scaling r=R v, v lies in a fixed compact interval whenever W is nonzero. The endpoints of the intersection with the original band depend on A,R but NOT on m_0. All log derivatives in m_0 of the integrated weight are bounded by fixed log powers times its full integral scale R/log R; differentiation only affects W (and any retained row phase), not the fixed band indicator. The prefactor R/(phi(M_r)log R) contains X/(D_g A U). To use the reciprocal row law (1), multiply the remaining smooth weight by m_0/U, a bounded function with bounded log derivatives; partial summation then estimates the m_0 sum by a fixed-power-small fraction of its positive reference row density. Equivalently one could use the physical-root integration with the appropriate smooth variation bounds. We do not assume the actual h' arbitrary high profile is a smooth weight.

We may remove m_0 sharing a prime with the fixed m_1 before applying (1): as in R88, there are a bounded number of such rough primes and the positive harmonic cost in a unit class of subpower modulus M is O(1/(M p)+1/U) per p. This is power-small relative to 1/M. If A shares a row prime with m_1, the entire fixed configuration was incompatible by (3) and was deleted. No artificial row independence is introduced. Together with (1), the fixed-log variations and all subpower residue-partition costs, the signed main has fixed-power saving at scale (8).

Finally sum over the true source ordinary tuples with their original factorial/phases. Each fixed prime-choice slot other than r has its harmonic factor 1/p from 1/A, so the sum is at most

    L^C product_j V_{Q,j}^{number of fixed slots from j} <= L^C.

This retains the actual full source ordinary profile, including high multiplicities and the designated smaller slot. It is the re-expansion of the original labelled branch, not an assertion of independence of source and target profiles. For the source group part the absolute harmonic sum with any fixed divisor-power and mark-list cost is bounded by

    sum_{A_P supported on group primes} tau(A_P)^C/A_P <= L^C,

by its Euler product and sum_{group p}1/p=O(H). Ordered source group list choices of fixed size per group are bounded by a fixed power of tau(D_g A_P) (and the original fixed-log normalizers), so are covered. Shared label products D_g have the corresponding original reciprocal sum <=L^C; the additional target active mark lists have harmonic factors 1/p as in (8). Incompatible overlap of a nonshared prime with source and target is deleted, not overcounted as a favorable event. The original finitely many fixed-ratio shared-product cells retain the same normalization and fixed-log counting cost. All low/e/target lists and Bonferroni gaps have the harmonic bounds from section 3. These summations prove (4) before the matching deletion.

On the real occurrence weights the complete source tuple coefficient is bounded by the original L^C times fixed divisor-power bounds; labelled prime list multiplicities and the exact low-profile test fit the same bounds. Thus R85's actual weighted deletion of adverse branching/row ambiguity is still negligible relative to X/phi(Q) with arbitrary fixed log accuracy for the superlog pin. The same (4) consequently holds on precisely its isolated physical raw matches. Retaining fixed moderate extra genuine polynomial-height target marks only changes the GRH modulus by their product and the harmonic sums by their allowed reciprocal products. This is legal provided the explicit stronger budget U P_high<=x^(tau0/2-epsilon) and the row/e centering margin hold.

## 5. Why keeping both complete high profiles is a different arithmetic problem

The preceding switch genuinely keeps a complete actual ordinary profile on one side; R88 could not pin even one full ordinary endpoint by a uniform long-root CRT. The new proof is confined to very-small U so the original high Q_0 slot is longer than U^2 in the GRH sense. At larger row heights the requisite free-prime AP relative bound is not supplied by this argument.

There is a further literal obstruction to the naive symmetric version. Suppose one fixes all other slots on both endpoints, leaves r in h=A r and r' in h'=B r' both original genuine Q_0 primes, and fixes the two rows. The actual relation is

    m_1 B r' - m_0 A r = K.

Here m_0 A and m_1 B are of height approximately (X/D_g)/r and (X/D_g)/r' respectively. Their gcd must divide K=x^o(1). Since r,r'<=x^eta0 and eta0<1/4, the modulus m_1 B/gcd(m_0 A,m_1 B) in the r congruence is >=x^(1-eta0-o(1)), while the r interval length is <=x^eta0. Thus after the other factors are fixed there is at most one such integer r, with no long progression on which to apply GRH. Even before requiring r' itself prime, this is not the one-free-prime regime of (5). A joint switch leaving more factors free might restore length, but then the free variables are actual several-prime products with a coupled affine equality; the permitted one-prime GRH estimate and row center (1) do not evaluate that signed joint profile. This is a concrete constraint, not an impossibility theorem for all switching methods.

So the residual in the new subrange is the full HIGH ordinary arithmetic on the other endpoint (and any genuine opposite-prime mask), not the source high-slot product. Outside that subrange even the first full-side switch needs additional progression input or a different grouping. The result addresses retained true RAW pairings; nonraw comparison terms and the untruncated post-Cauchy high-pin relative tail remain separate as in R83--R88. Neither the twin-prime conjecture nor the Collatz conjecture is solved by this partial comparison.
