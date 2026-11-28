# Two-HIGH near-square capacity with label-adaptive displacement sets

2026-11-29 JST, Issue #10. Continuation of 0204d84c1ed15d05319462f0311ca2205e74f796 and the earlier displacement/correlation result. Paper-level deduction. The two polynomial-HIGH supply allows a stronger terminal non-twin bound, even when cumulative displacement is not the same for all roots.

## 1. Six forms and three independent pins

Write L=log R and fix positive polynomial bands for two distinct plus HIGH labels r,q, with r<=R^a1, q<=R^a2 and a1+a2<1/2. Use the actual source family constructed in section 6 of the preceding note: r in the small fixed eta band, q in [R^.2495,R^.2496], first landing X at height r; a prescribed growing short word with deterministic gain g=L^o(1); then Y=X-g, the actual plus HIGH at q landing at z=Y-q+1 and height q. Both source pairs, after dividing their prescribed prime label on the plus side, are rough to a common fixed polynomial cutoff. This includes v=(Y+1)/q prime and Y-1 rough in the semiprime-row construction.

Let H=floor(sqrt R/L^B) for fixed B>0. Suppose an actual continuation from z first hits H with extra gain d<=.6(H-q). Inherited completed-event potential gives final idle >=(H-q)/40-O(1), hence both terminal neighbors at y=z-d are Q-rough with Q=H/100 for all large R. The canonical history before q had height O(R^.2496), so no earlier first-H occurrence. If the terminal pair is not twin, choose a composite side y+e and a least prime divisor t, necessarily Q<=t<=sqrt(2R+1), distinct from r,q. The three independent CRT pins are
  y+d=0 mod q,
  y+d+q-1+g=0 mod r,
  y+e=0 mod t.
If they are incompatible the count is zero (for these distinct primes they are compatible). Since rqt=o(R), the interval of y in the CRT variable has length O(R/(rqt)).

The six rough forms before division have shifts from y
  -1, 1, d+q-2, d+q, d+q+g+r-3, d+q+g+r-1.
They are all distinct: d,g>=0 and q,r polynomially large. Divide the source plus forms by r,q respectively and the composite terminal side by t. Each divided form remains >1 and rough to a sufficiently small fixed polynomial cutoff R^epsilon, and below this cutoff the three pins are invertible at the sieving primes. The local forbidden residues are exactly the same as for the undivided six forms. Let P be the product of their nonzero pairwise differences. Uniformly |P|<=R^O(1). Discard small primes <=7 and divisors of P for an upper. By ordinary fixed-dimension upper fundamental lemma at D=R^xi, with epsilon sufficiently small and xi>0 such that a1+a2+1/2+xi<1, the number at each (r,q,d,t,e) is
  << R/(rqt L^6) S(P) + D L^5,
where S(P)=product_(ell|P,ell>7)(1+C/ell) for an absolute fixed C. This is a CRT count, not a model of independent actual paths. For |P|<=R^O(1), uniformly S(P) << (log L)^C' by splitting at L^2, Mertens below, and at most O(L/log L) large prime factors above. The numerical value of C' is not needed.

The reciprocal sum over primes Q<=t<=sqrt(2R+1) is O_B(log L/L) by dyadic Chebyshev. The extra log saving is a genuine consequence of the near-square terminal interval, not an extra primality assumption. Every canonical root in the constructed family is recovered uniquely from r,q,d,y: X=y+d+q-1+g, A=X+r-1. Choosing one root per initial second-HIGH state preserves injectivity; counting all possible roots for an upper is harmless.

## 2. Fixed displacement: a log saving without a loglog determinant penalty

For a fixed d and deterministic g, the nonconstant difference factors in P are, up to signs and constant powers, of the forms q+d+j, r+g+j, r+q+g+d+j for finitely many fixed small integers j. Constant differences equal 2. Group the singular factor into the three products associated to these linear families. Apply Holder with exponent 3 to the weighted measure 1/(rq). The one-variable shifted-prime reciprocal estimate in the preceding displacement/correlation note (its equation (4), with a bounded number of linear factors) applies to each group raised to the third power, with an enlarged fixed C. For the mixed group fix q and apply the estimate to r with the shift q+g+d, uniformly in q. Sum reciprocal q over its polynomial band, which is O(1). All shifts are O(R) and none of the factors is zero on the bands. Thus
  sum_{r,q} S(P)/(rq) << 1
uniformly in d,g. Summing the terminal-pin bound yields
  N_non-twin(d) <<_B R log L/L^7.
The CRT remainder is O(R^(a1+a2+1/2+xi) L^5) up to absolute factors, negligible. The same argument can count two tiny polynomial HIGHs from section 5 of the preceding note, or any actual two-HIGH supply satisfying these geometry and roughness conditions. There is no assumption of a new lower bound on the continuations.

## 3. Label-dependent displacements

We can allow each pair of source labels (r,q) its own set S_{r,q} of extra gains, with |S_{r,q}|<=K, where K<=L^C0 for some fixed C0. This may depend arbitrarily on r,q,R, and even be chosen from the observed continuations. The set must be shared by roots with the same pair of labels; it cannot be a separately budgeted set for each root. There is no bound on the size of the union of the sets over all r,q except that the individual allowed d are nonnegative and <=.6(H-q). In particular the total displacement from the first HIGH, g+q-1+d, can vary over polynomial ranges because q varies.

Use the crude UNIFORM determinant bound, not the shifted-prime average from section 2 (which would not hold automatically for these adaptive shifts). Sum the six-form bound over each allowed d and t, then over r,q. The reciprocal sums of r and q are O(1), so
  N_non-twin({S_{r,q}}) <<_B R K (log L)^C'' / L^7.
The remainder, multiplied by K, still has fixed power saving. This statement is uniform over all such choices of sets: allowing arbitrary sets after observing the data does not invalidate the bound since the pointwise arithmetic upper is uniform. The one-HIGH analogue uses four forms and gives O_B(R K (log L)^C'''/L^5) if only r indexes the displacement set. A global fixed alphabet permits the stronger averaged loglog factor by section 2 and the previous one-HIGH note.

## 4. New direct sufficient transport target

Use the slower quantitative compact word k=floor(sqrt(log L/log log L)) and the section 6 source supply R L^(-4-o(1)) of distinct second-HIGH states with a canonical ancestry. Sufficient for twin infinitude is the following concrete, still OPEN, transport statement on an unbounded sequence of R:

* At least R/L^5 actual canonical roots from this source reach first H=floor(sqrt R/L^B) for a fixed B>0.
* Their additional gain from the second HIGH is d<=.6(H-q).
* For each source label pair (r,q), the selected gains occupy at most L distinct values.

Indeed the non-twin bound is O(R (log L)^C''/L^6)=o(R/L^5). Therefore some selected roots end at twin pairs in every slab of that sequence for large R, and the centers are >=R/2. Distinct endpoint multiplicity need not be controlled for this implication: the upper counts roots. We are asking for an absolute number of successful roots, not claiming a survival probability. Relative to the established lower on source size, the target can be met by a subset of order a reciprocal logarithmic fraction, rather than a constant fraction. More generally any exponents beta,kappa>=0 with beta+kappa<3 give a sufficient target R/L^(4+beta) actual successes and at most L^kappa gains per label pair. For a common single d, section 2 also permits any successful count asymptotically exceeding R log L/L^7. This is a different sufficient criterion from a lower on one common displacement for the entire cohort.

The previous compact source with two tiny polynomial HIGHs already achieves R L^(-6-o(1)) actual terminal count at exponent .28325, with g fixed and d=0 from the second HIGH. Thus if such a lower could be continued to H with a new common d, the fixed-d non-twin upper is smaller by almost one logarithm. It is not established that any such continuation preserves the source lower. Likewise, the stronger .2495-.2496 second-HIGH supply plus local stopped connectors is not yet a near-square lower. The key task is to construct actual low-gain continuations with low displacement entropy conditional on the labels, or obtain another sufficient direct criterion. No independence/multiplication of hypothetical survival rates is used.

## 5. Verification and scope

The six-shift, three-pin, divided-form geometry was exercised in research/lean/negative_min_quantitative_translated_high_audit.mjs @123ee870cc06f309d201aab13fe77661167ca3ed: 470 tuples, 3760 residue checks and 84600 cofactor checks, with 1440 residue collisions. This is finite arithmetic verification, not the analytic upper proof. The ordinary upper sieve, reciprocal prime average and completed-event potential are inherited from the prior displacement note; the determinant grouping and adaptive-label bound are the new deductions. No independent specialist audit, Lean verification or claim of twin infinitude. Static .3381, actual .35 and M85 still open. No modification of core or other branches.
