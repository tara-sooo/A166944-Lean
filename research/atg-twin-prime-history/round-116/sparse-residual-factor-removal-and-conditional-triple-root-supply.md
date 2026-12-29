# True sparse residual-factor removal and a conditional two-mark triple-root supply

This note works on the exact genuine least-q, P1-or-P2 residual population of R110. A new useful one-sided estimate is a **uniform arbitrary-mark two-form upper**, which removes a small harmonic sector of the actual P2 residual least factors without consuming the positive R110 mass. This gives positive real unbalanced-or-prime sectors and a stronger per-q quantitative alternative: either the genuine residual-prime mass is positive at a fixed fraction of its natural scale, or a harmonic-positive family of second prescribed actual prime factors has genuinely many prime roots with the final cofactor itself prime. The latter is an exact triple-product ladder of *two* prescribed actual least factors, conditional on the first alternative's scarcity, not a P2 model. In both cases the genuine roots are those satisfying the SAME R110 predicate. We also verify why the currently available two-point correlations do not select one alternative. No twin-prime or unconditional P1/P2 split is claimed.

Throughout use R110 (hard-cutoff-prescribed-least-prime-with-only-two-or-three-neighbor-factors.md) in its actual unconditional range. Let L=log x, x^(.12500)<q<=x^(.12501) be a true prime, Y=x/q and z=x^(.12502). Let R_q denote exactly the genuine records x/2<p<=x-2 with p prime and p+2=q n squarefree, n>1, P^-(n)>=z, 1<=Omega(n)<=2. Thus Y/2<n<=Y. Write M(q)=#R_q, M_1(q) for its true n-prime count and M_2(q) for its true n-two-prime count. For the near-full set of q from R110, M(q)>=cY/L² with a fixed c>0. The R110 conclusion is not modified to condition on a further arbitrary mark.

## 1. An ordinary two-form upper for the same real P2 residuals

For every true prime r with z<=r<=sqrt(Y), define

    M(q,r)=#{p in R_q : n=r s for some prime s>r}.

Here r must be the actual least residual factor; the full neighbor has distinct actual prime factors q<r<s, and the actual remaining cofactor s is prime. The nonnegative counts M(q,r) sum to M_2(q) exactly. Relaxing the order r<s can only increase an upper.

There is an absolute fixed constant C such that, uniformly in the allowed polynomial q,r,

                         M(q,r) <= C Y/(r L²).                (1)

Indeed the genuine prime conditions on the remaining integer s are precisely

                       s prime,      q r s-2 prime.

The original physical slab and order restriction put s in a subinterval of length at most T=Y/r, with T>=sqrt Y of a fixed positive polynomial height. Enlarge to a convenient full interval of this scale. The two rational roots 0 and 2/(qr) are distinct. For each prime l>=5 not dividing qr, the two forbidden residues modulo l are distinct; for l=q or r only the first is present. All tested prime values are of polynomial size on the genuine slab, so the ordinary upper sieve at a sufficiently small fixed-power cutoff below both forms is valid. The singular correction from the at most two polynomial-height primes dividing the leading coefficient qr is uniformly bounded (in fact tends to one relative to the generic local factors), and the finitely many small prime conditions have a fixed cost or yield no admissible values. The ordinary dimension-at-most-two Selberg upper on this polynomial-long interval therefore gives O(T/(log T)^2)=O(Y/(r L²)), uniformly. For example choose sieve level R=T^epsilon and cutoff Z=R^(1/10): the standard square diagonal sum retains a positive fraction of its complete reciprocal product by the expected log index bound <=2 log Z+O(1); the original CRT rounding O(R^4 L^C) is negligible on choosing epsilon small. Mertens gives the claimed product bound. This uses only the routine true two-linear-form **upper**, not a prime-pair asymptotic.

The same upper can be summed over ANY genuine q,r choices with any nonnegative weights 0<=w(q,r)<=1:

    sum_{q,r} w(q,r) M(q,r)
                <= (C x/L²) sum_{q,r} w(q,r)/(q r).           (2)

There is no requirement that w(q,r) be a product of independent filters. This is a positive upper summed after fixing the actual two labels. It is not a replacement of the signed BFI error with arbitrary joint weights, which would be unjustified. This distinction matters: the R110 lower uses a well-factorable coefficient with w(q) only; (2) is a separate true upper at the completed-prime-root level.

Ordinary Mertens gives a uniform fixed bound

    H_q^* := sum_{z<=r<=sqrt Y, r prime} 1/r
             <= C0,

and in fact H_q^*=log((1-log q/L)/(2*.12502))+o(1) uniformly in the indicated fixed q exponent range. This is a bounded positive constant; it does not count P2 rows.

## 2. Positive support persists after removing any harmonic-small sector

Fix a near-full good q of R110. Let B_q be ANY subset of true primes in [z,sqrt Y], possibly chosen using the actual p,q,r population, with reciprocal mass <=epsilon. Delete from R_q only the P2 records whose actual least residual factor lies in B_q. By (1) their real number is <=C epsilon Y/L². Hence for epsilon<c/(2C) the retained set has

              # (retained actual P1 and P2 rows) >= (c/2)Y/L².   (3)

The original actual squarefreeness, least q, z-roughness and true primality of p are all retained. This gives a positive sector on exactly the original records, not a new synthetic distribution.

For instance, remove the exponent window of P2 residuals with least r >= Y^(1/2-delta0) and <=sqrt Y. Its reciprocal mass is

              log( (1/2)/(1/2-delta0) )+o(1),

so a sufficiently small fixed delta0>0 fits (3). The surviving genuine roots have either n prime or n=r s prime-product with

             log r/log n <= 1/2-delta0/2,
             log s/log n >= 1/2+delta0/2                      (4)

for large x, since log n=log Y+O(1). This is a real positive unbalanced-or-prime sector of the natural R110 scale, uniformly on near-full q. More generally remove finitely many or arbitrary q-dependent sets of exponent intervals whose reciprocal mass is below the same bound. In particular one can excise a chosen narrow problematic factor-shape region before another comparison, provided its actual harmonic measure is small. Balanced/nonbalanced statements here are about actual r and s of the residual, not the already prescribed small q.

The normalized residual log-share second energy on every row retained in (4) exceeds 1/2 by a fixed positive amount (and is one on residue-prime rows). This follows from the genuine exponent relation and does not come merely from the trivial two-coordinate dimension bound. Still this does not isolate P1: unbalanced P2 residuals occur in precisely the alternative left in (3).

## 3. A real conditional second marked prime lift, or a P1 lower

There is a useful stronger dichotomy on the SAME near-full q family. Either

                   M_1(q) >= (c/2)Y/L²,                      (5)

or else M_2(q)>=(c/2)Y/L². In the latter case let

    G_q={ true prime r in [z,sqrt Y]:
                        M(q,r) >= c1 Y/(r L²)},

where c1>0 is chosen so c1 C0 <= c/4. Then the total number of P2 rows with r outside G_q is at most (c/4)Y/L² by its definition and the harmonic bound. The actual rows with r in G_q number at least (c/4)Y/L². Combining this genuine lower with the independent two-form upper (1) gives

    sum_{r in G_q} 1/r >= c/(4C).                             (6)

Furthermore one may require r outside any harmonic subset of mass <=c/(8C) and retain a positive harmonic lower, since (6) is an estimate on its actual set of labels. For every q and r in this conditional good graph, the true prime count lower is, equivalently,

    #{ s prime : x/2< q r s-2<=x-2 prime, s>r,
          original R110 conditions } >= c1 x/(q r L²).       (7)

The second mark r is an actual least residual prime with a genuine final PRIME cofactor s. No replacement by a semiprime proxy has been made in (7). Each record is counted at most once in this q,r indexing because q is the true least and r the true next least. Thus the consequence of the scarcity of (5) is a quantified true triple-root supply at the real reciprocal normalization, not just that an abstract third-order energy is nonzero.

For clarity this also yields a collective conditional statement if the residual-prime mass is small across the q band. Let Q_good be its near-full R110 family and H=sum_{q in Q_good}1/q, bounded below by a fixed positive constant (the exponent band has positive fixed width). If

    sum_{q in Q_good} M_1(q) < (c/4) x H/L²,

then by Markov applied to (5), a subset Q_2 of q of harmonic mass at least H/2 has the alternative (6). Summing (6) over those q,

    sum_{q in Q_2, r in G_q} 1/(q r) >= c H/(8C).             (8)

These pairs can be restricted to a finite common fine log-exponent partition of the r range, if desired: one such region retains a fixed fraction of (8) by positive pigeonhole, with the genuine local r upper condition unchanged. No choice of P2 or r labels has been imposed in the R110 lower. This is the other side of the dichotomy, conditional on a small global P1 fraction.

One can turn (8) into a concrete common-support statement with actual prime labels, useful for composing the prescribed-child constructions. On a chosen fixed r region containing positive edge harmonic mass, normalize the genuine reciprocal probability laws of q and r separately. Their bipartite good adjacency 1_{r in G_q} has edge probability bounded below by a fixed delta>0, after retaining the condition that r lies in its actual feasible range for q. For any fixed integer k, choose k q labels independently from the normalized true q law. The expected reciprocal mass of their common good r-neighborhood is E_r[d(r)^k]>=delta^k, by convexity, where d(r) is its actual good q-degree in the probability normalization. Duplicate q labels have probability O_k(1/(q_min H)), tending to zero. Thus some k distinct actual q's have a genuine common good r-neighborhood of normalized reciprocal mass at least delta^k/2. One can select any fixed number of distinct actual r's from that neighborhood because the atoms tend uniformly to zero. For each pair of selected q and r, (7) holds for its genuine root count. These are different root pairs with their true least labels, not a claim that one p has several different least factors. This uses no new shifted-prime distribution input; it is an explicit conditional combinatorial supply on the same arithmetic measures.

Equations (3),(5)-(8) are one-sided true support estimates, not a reparametrization of the P1/P2 indicator. They are valid without knowing the desired P1 count. They do not themselves select the P1 side of (5).

## 4. What the usual two-point correlation results actually pay here

For possible independent selection of (5), I rechecked the primary correlation statements rather than assume a theorem about fixed polynomial q and a hard-rough residual.

* S. D. Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1, https://arxiv.org/html/2612.15815v1 , Theorems 1--3, 5 and 12, Corollary 11. Thm 3 is a log-weighted prime-versus-Cramer comparison for fixed affine coefficient and fixed nonzero shift, uniform one-bounded multiplicative f, with absolute error O(x L^(-1/2+eta)). Its w-cutoff is between fixed log powers and exp(L^(1/2)). The R110 natural total scale in the log-prime normalization is x/L (one q dyad has an additional factor ~1/L), so that displayed error does not resolve the parity contrast on these same rare records. Thm 5 allows divisor-bounded f with a bigger absolute error, not an improvement at this rare scale. Thm 2's O(x L^(-1+eta)) is for both factors of Mobius/Liouville type on fixed affine forms, not for the prime indicator times the polynomial-q hard-rough pin; even its stated absolute scale is not a relative o(x/L) here. Cor 11's positive Omega distribution applies in its explicitly stated central/large-deviation range alpha=(k-1)/log L compactly inside (0,3), not k=2/3. Thm 12 has arbitrary fixed-log precision for actual subpower amplifier prime products with a free cofactor. Its prime-cofactor specialization does give a positive two-prime supply on that separately marked support. Those amplifier primes are subpower, smaller than the present polynomial least q, so they cannot be inserted into n or p+2 on R110 without changing its actual predicate. Nor is a moving polynomial q recovered just by reading the theorem's fixed-affine-form notation.
* OpenAI/math, *Ordinary two-point correlations of multiplicative functions*, official Lean summary https://github.com/openai/math/blob/main/lean/docs/007.md . The binary corrected Elliott and quantitative Liouville bounds concern fixed nonproportional affine forms and true multiplicative one-bounded functions under the stated uniform nonpretentiousness. The conditional prime indicator in p=q n-2, and the same actual R110 hard pin/rough-count truncation at varying polynomial q, are not such a two-function test. Replacing them with a rough or multiplicative model is exactly the missing signed comparison. No independent one-sided R110 parity estimate follows from this substitution.
* J. D. Lichtman, *Averages of the Mobius function on shifted primes*, arXiv:2009.08969, https://arxiv.org/abs/2009.08969 . The principal cancellation is on average over moving additive shifts h with log H/log log X tending to infinity (and related higher shift averages). Here the additive shift is the fixed 2 and it is the multiplicative least factor q that is averaged. The h-average does not assert cancellation on this one h. Turning q into an independent additive shift by the raw determinant is precisely where the actual higher residue requirement reappears. This theorem is not an estimate for those q-dependent profiles.

These are statements of the actual original hypotheses and precision, not a universal negative theorem about possible new analytic work. They leave (5) genuinely open. Ordinary fixed-form upper sifting supplies (1)--(8) and hence the harmonic-sector constraints and true second-mark lift, but does not by known inputs choose the P1 alternative. R111's independent positive private-coordinate second tensor on this same population may be combined with (3) on a retained sector, yet does not give its first residual energy lower. A new relative prime/prime or higher-label signed estimate is still required. None of the above is a claim of true twin supply, an independent corrected rank lower on that first matrix, or a new formal Lean proof.

