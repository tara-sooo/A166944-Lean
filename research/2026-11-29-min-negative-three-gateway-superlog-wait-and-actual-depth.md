# Super-log-log waiting and growing actual depth on the large label-three gateway

2026-11-29 JST, Issue #10. Continue 1919de4a and fa6eb483. Return to the high exponent band [.2855,.2856] with the altered v=2 mod3 source of the label-three gateway. The fixed congruence modulus need not contain every prime up to the eventual waiting length. A relative union estimate on the omitted short prime range yields a genuine improvement of the growing waiting lower while retaining R L^(-2-o(1)) roots. This is still not a polynomial-in-R waiting lower for this large HIGH band.

## 1. A larger actual quiet scale by separating the modulus from the rough cutoff

Write L=log R, ell=log L. Use the uniform Wu source lower and relative upper of e077f73d section 1, with the altered base v=2 mod3 in 1919de4a. Namely r,v are primes, r in [R^.2855,R^.2856], v=3 mod4, v=2 mod3, v=1 at all other odd primes <=K; M=4 times their primorial. The old source form rv-2 is rough through 4R^.2856. Canonical first HIGH r and plus-3 gateway y=X-2 are as before. At every prime <=K the two y neighbors are units; the only possible preemption of the label 3 at suffix tick 2 is at tick 1 with spatial form y+1.

For M<=L (and even for M<=L^C fixed) the inherited lower on the source is c0 S_R, S_R=R/(phi(M)L²), with c0>0 independent of the particular reduced v class and M. The relative upper for a joint specified pair of reduced r,v residues at a prime q>K, q<=R^.01, is <=C0 S_R/(q-1)^2 plus power-small errors (the same long-variable two-form sieve and BT on r as in e077f73d). Summing these upper bounds over polynomial-in-log many small class choices preserves a power saving. Constants c0,C0 can be fixed first for M<=L, so choices below are not circular.

Choose a fixed small delta>0 and put Z=floor(K^(1+delta)). For each q in (K,Z], either divisibility y+1=0 or y-1=0 gives at most 2(q-1) reduced residue pairs (r,v) modulo q, since r nonzero determines at most one v for each sign. Thus the count with any such spatial divisor is at most
    2 C0 S_R sum_(K<q<=Z) 1/(q-1) + o(S_R)
      <= 2 C0 S_R [log(1+delta)+o(1)].
This is a SPATIAL union, not a sum over all ticks. Choose delta sufficiently small that 2 C0 log(1+delta)<c0/4. Mertens makes the o(1) uniform for the displayed cutoffs as K grows. The remaining population has both y neighbors Z-rough, even though the imposed modulus only goes to K.

For a first actual interruption of the intended gateway or of the following W=floor(Z) idle ticks by q>Z, a specified tick and sign give one joint residue pair at q, by the exact clock/spatial equations (r invertible modulo q for the small range). For q<=R^.01 the relative upper is therefore
    O(S_R (W+1) sum_(q>Z) (q-1)^(-2))
       =O(S_R/log Z)=o(S_R),
using the elementary dyadic prime bound sum_(q>Z)q^-2<<1/(Z log Z). For q>R^.01 the raw fixed-r argument uses the O(L) divisors of each nonzero clock integer O(r+W) and the unique v pin. The original r is spatially absent at X and y; q=O(r) implies rq=o(R), absorbing +1. The resulting O(R^(1-.01+o(1))) loss is negligible. The first discrepancy argument covers the tick-one preemption and all post-gateway ticks. We obtain >=c S_R actual roots with the real plus 3 at tick2, both y neighbors Z-rough and a following quiet interval of length W. No reflected divisor was introduced.

Now fix any kappa satisfying 1/(1+delta)<kappa<1, and take K=floor(ell^kappa). Then log M=O(ell^kappa)=o(ell), so M<=L for large R and S_R>=R L^(-2-o(1)). Put eta=kappa(1+delta)-1>0. The actual waiting length is
    W=floor(K^(1+delta))= (1+o(1)) (log L)^(1+eta).
Thus on R L^(-2-o(1)) canonical roots and distinct y (bounded reversal by r|y+2) the quiet interval grows by a FIXED positive power faster than log L. The previous 1919de4a bound was c(epsilon) log L at density Omega(R/L^(2+epsilon)). No numerical delta or eta is asserted because the source lower/upper constants are not evaluated. They are fixed independently of R. Neither a positive power of L nor of R is implied by this theorem.

## 2. Same-root growing actual suffix after the quiet interval

We next reuse the four-form fixed-r upper and first-use word argument in fa6eb483, but there is no additional polynomial p pin at the start. The source old forms are v,rv-2 rough to a fixed positive exponent; y=X-2 is the actual gateway landing of height r+1. Fix 0<gamma<1, Y=exp(L^gamma), B=exp(3L^gamma), j0=floor(kappa0 log L/loglog L) for 0<kappa0<2gamma (e.g. gamma=.25,kappa0=.4). Consider any word of at most j0 moving events after y with labels <=B. Include all small labels and all repeats; each new prime q receives one v residue, repeated occurrences need not be charged twice. No word label equals r for large R. We may drop the fixed odd source classes for the upper but retain v=3 mod4 for the replay. The reciprocal word sum is L^(kappa0+o(1)), as in fa6eb483 section3. All prefix displacements d<=j0 B are subpower. At a prefix end y-d the old two and new two rough forms have distinct shifts 0,-2,-r-3-d,-r-1-d. Their determinant and word-pin products have log size O(L), so a fixed-dimensional clipped integer upper gives
    O(R (log L)^C/(r P L² (log Y)^2)) + R^(2u+o(1))
per word of distinct-prime product P, for a sufficiently small fixed root level u. Sum over r and words: raw word count R^o(1), .2856+2u<1. All roots with ANY such Y-rough endpoint are at most
    O(R L^(-2-2gamma+kappa0+o(1))) + power-small
      = o(R L^(-2-o(1))),
where the last comparison is to the specific source lower in section1 (whose log loss is O(ell^kappa), kappa<1). This upper includes twin endpoints; no finite-twins assumption.

Outside these roots the next actual wait at every enumerated prefix is <=2Y. A first label q>B before depth j0 either is r or is a new independent spatial pin. The original r is impossible throughout because X−(y-d)=2+d is even and o(r), so neither neighbor is divisible by r. For other q>B, the fixed-r, fixed-word replay specifies every candidate next clock integer during 2Y ticks, with O(L) prime divisors per tick and size O(r+j0Y). The spatial pin costs O(R/(r P q)+1), and +1 is absorbed by .2856*2<1 with P=R^o(1). Sum reciprocal word weights and r, obtaining O(R (Y L/B) L^(kappa0+o(1))), negligible. Inductively every retained root completes j0 additional ACTUAL moving events after the quiet gateway, with elapsed time <=2j0Y and gain <=j0 B, height r+R^o(1). The first of these later events has label >Z, by the spatial roughness obtained in section1, and full wait >W. Thus the actual same-root lower includes an explicit super-log-log quiet period, a subsequent diverging actual label, and an unbounded number of real events, all before any fixed exponent height increase. No large new HIGH or near-square late survival follows.

This theorem needs only the upper of the old two-form source and the uniform source lower at a small fixed v class. In particular it does not import a claim of actual density transfer from the original v=1 mod3 cohort. The fixed-offset near-square sufficient condition of 1919de4a remains OPEN. The particular retained roots here eventually move again, and cannot be counted as the no-further-move successes in that criterion. The excluded o(S_R) exceptional population is still much larger than the sparse target scale R/L^4.6; it is not ruled out as a possible source of successful rare roots.

## 3. Status

All arithmetic identities are those of the previously executed label-three and first-use audits (ee147c0e, ece9b174, f6750be9). The new gain in waiting length follows from the spatial union sum versus the clock union sum; no new finite experiment is used as evidence for its asymptotics. The analytic source theorem and upper sieve are inherited, not independently reverified. Paper-level, no new Lean build or independent specialist review. No .35/M85 or twin proof, main/core/siblings unchanged.
