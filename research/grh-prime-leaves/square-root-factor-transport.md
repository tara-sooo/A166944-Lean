# Square-root factors on the actual prime sweep

Research branch `research/min-grh-prime-leaves`, following [the strict-record law](prime-sweep-record-law.md), base `01b8203a80f83a4b293e2ba615615b85d12191ef`. 2026-12-01 JST. Paper derivations and finite diagnostics have separate status. The target is Dirichlet GRH implying infinitely many twin primes.

The main quantitative conclusion concerns individual actual trajectories. For each fixed m and epsilon, at least X^(1-epsilon) true leaves exhibit m different square-root-exceeding prime factors on one side within distance X^epsilon. Farther down, each seed that fails to make a square-root-exceeding **label update** must visit at least a constant times X^(1/4) sqrt(log X) positions where two such factors would immediately give that update. Their joint frequency with the visitation weights remains open.

| Derivation | Result |
| --- | --- |
| This note | Exact terminal detector and two-sided interior factor mass at an early actual stop |
| [Polynomial records](polynomial-record-factor-replacement.md) | GRH cofactor bounds, replacements on one real path, prescribed increasing records and retention of genuine leaves |
| [Failure and merging](square-root-tail-cut.md) | X^(1/4)-scale crossing capacity and a bound for pairs sharing a large prime in their early paths |
| [Exact tests in a lower strip](square-root-trial-strip.md) | Quantitative sufficient joint-hit rate, still valid after a long repeated-label history |
| [Python audit](square_root_factor_audit.py) and [results](square-root-factor-results.json) | Independent finite root checks, real replacement and merger witnesses, cut and strip counts |

## Exact detector before the final update

Use the fixed-7 seeds of lane X, uniform on the finite set C, with B in [3X/2,2X]. Put M=2X+1, Y=sqrt(M), and let S_y=R_y(B-6), including absorption at 0. For either sign define

    A_e(s) = sum_{Y<p<=M, p prime} 1_{p divides s+e},     e in {-1,+1}.

The argument s is a visited lattice point, 0 <= s <= 2X. At 0 use ordinary divisibility of ±1. Each sum is 0 or 1 because two factors >Y cannot divide a nonzero integer of magnitude <=M; multiplicities above Y are also one. At the end of the Y sweep, either S_Y=0, or both positive neighbors have no factor <=Y. In the latter case each is itself a prime >Y, and the very next chronological label is S_Y-1, a strict new record. Conversely every actual strict record >Y is such a twin-to-zero event. In particular, with G the requested bit, one has pointwise

    G = A_-(S_Y) = A_+(S_Y) = A_-(S_Y) A_+(S_Y).

These equalities involve a frozen endpoint, not the sequential list of fired primes. Under the unrestricted CRT comparison, the expected one-sided frozen count on this band is asymptotic to log 2, while the probability of any two-sided sequential activation tends to 3/4. The former uses the sum of 1/p and the latter the complement of the product of (1-2/p). They need not give the same extrapolation to actual integers. No value for the actual gate is inferred from either.

For any earlier cutoff v, the exact finite identity

    E G = E A_e(S_v) + E sum_{v<q<=Y, q prime} (A_e(S_q)-A_e(S_{q^-}))

holds with no independence assumption, including sweeps that reach zero. The changes are signed and only nonzero on actual stage activations. An estimate of net loss from a positive initial mass, strictly smaller than that mass on an unbounded sequence, would prove the target. In fact any nonempty gate on unbounded X suffices for infinitude, even when its probability tends to zero. The cutoff-dependent endpoint in this telescoping sum is the arithmetic difficulty.

## A GRH estimate at the low cutoff

Write L=log X, fix 1/2<theta<1, z0=exp(L^theta), v=L^(1/2), and P=prod_{p<=v}p. The seeds are B=12 mod 30, B=-1 mod 7, B-1 prime, and the five B+j (-2<=j<=2) have no factors in [7,z0] except the allowed 7 on B+1. For e=±1 let H_e(s)=L^(-1) sum_{Y<p<=2X+1, p|s+e} log p. At S=S_v the following holds under Dirichlet GRH:

    E H_e(S) = 1/2+o(1).
    Pr(for BOTH signs, S+e has a prime factor in
       [X^(1/2+eta), X^(1-eta)]) >= c

for some absolute positive c,eta (with theta fixed) and all large X. These are factors of the two actual integers at the stopped vertex. The firing label is the *least* factor of their product.

Here are details of the estimates, also preparing a polynomial-record application. On any admissible seed phase a mod P, write S=B-D(a). Multiples of P are uncrossable by labels <=v: from 6-lattice distance h>=0 above a multiple, a crossing with 0<=h<d(p) would require h=±1 mod p. The first nonnegative multiple of 6 with this property is d(p), for p>=5. Thus 6<=D(a)<=6+P and both S+e are units mod P. There are asymp P/(log v)^5 admissible seed phases. Each has mass comparable to

    U = X/P * (log v/L) * (log v/log z0)^4.

Indeed the prime B-1 has a reduced AP and the four other initial forms are sifted above v. The GRH prime number theorem in a reduced AP of polynomial modulus gives absolute remainder X^(1/2+o(1)), uniformly (also for a fixed dyadic subinterval). The fixed-dimensional fundamental lemma with level exp(L^((1+theta)/2)) has relative error o(1) in its Euler main term. Summing over its squarefree divisors costs at most level times a fixed power of log X, by the divisor bound on average. All relative estimates below may be made per phase, including phases of small absolute frequency.

Put n=S+e. We have log n=L+O(1). Fix eps>0. For v<p<=Q=X^(1/2-eps) use the same sieve with the extra congruence p|n. Outside forbidden residues the conditional density is 1/(p-nu_p) times 1+o(1), in the Euler main term: nu_p counts distinct forbidden residues of B, including the prime-variable nonunit (at most five). At a forbidden pin the count is zero. Such collisions divide the product of the nonzero differences between the tested form and the initial offsets. Its log is O(log X), so the total lost sum of log p/p at collision primes >v is O(L/v)=o(L). The total absolute GRH remainder after all these pins, including log weights, is <=X^(1-eps+o(1))=o(U). Mertens' prime sum therefore gives normalized expected contribution log Q/L+o(1).

For Q<p<=Y the upper sieve on the progression mod Pp gives count <=C U/p (free length >=X^(1/2-o(1))). Retain prime B-1 by sifting it to X^kappa, with small fixed kappa, and the four initial forms to z0. Relative to a product with distinct roots, exceptional primes r>v dividing any polynomial-size nonzero determinant contribute only O(1) multiplicatively: split at L and use Mertens on (v,L] and sum_{r>L,r|Delta}1/r<=log|Delta|/(L log L). Thus this band costs O(eps L)+o(L) in unnormalized logarithm. The same bound C U/p applies through X^0.6. Higher powers p^j (j>=2) up to X^(1/4) have count <=C U/p^j by the same progression sieve. For powers above X^(1/4), even the unrestricted number of n in the interval counted with multiplicity is O(X^(7/8+o(1))+X^(1/2+o(1))): at most O(t^(1/2)log t) prime powers with exponent >=2 up to t, followed by partial summation for X/p^j+1. Logarithmic weights are harmless. The sum of log p/p^j for p>v and j>=2 is o(1). Subtraction from log n followed by eps down to zero proves the asserted log mean.

A strict improvement over 1/2 in *probability* comes from an estimate at the other end. For fixed small delta>0 and p>X^(1-delta) write n=mp, m<=3X^delta. Since n is a unit mod P, so is m; p runs in a single reduced residue mod P. Writing n=B-h (h=D(a)-e), sieve p and mp+h-1 for primality and the other four mp+h+j up to z0. All resulting linear forms have distinct roots away from primes dividing m times the fixed, nonzero offset differences, including h+j for collisions with p. The determinant bound above is uniform in m. The interval in the free variable has length comparable to X/(mP). A fixed-dimensional upper sieve gives

    count for this m <= C X/(mP) * (log v/L)^2 * (log v/log z0)^4.

One may take a common sieve level X^0.1 with a sufficiently small fixed kappa for the two prime forms; the O(1)-per-residue divisor remainder times the divisor multiplicity is absorbed by the free length. Sum 1/m over m with no prime <=v by the Euler product through 3X^delta, obtaining O(1+delta L/log v). Division by U gives Pr(p>X^(1-delta))<=C delta+o(1), with C independent of sufficiently small delta. If u_e=Pr(A_e=1), then E H_e <= (1-delta)u_e + (delta+O(1/L))Pr(p>X^(1-delta))+O(1/L). Hence u_e >= (1/2-C delta^2-o(1))/(1-delta)>1/2+c_0 for a fixed small delta. The near-square-root band (Y,X^(1/2+eta)) costs O(eta)+o(1) by the preceding AP upper bound and the near-top band costs O(eta)+o(1). Take eta small compared with c_0. Each sign has interior probability >1/2+c, so inclusion-exclusion supplies the simultaneous lower bound. No independence between sides was used.

On this simultaneous set both cofactors are >1 and <=3 X^(1/2-eta), so the next actual label divides a cofactor and has that same upper bound. Neither large prime survives on either side after the next step: discrepancies are d(q) or d(q)±2, strictly between 0 and the old large prime. More generally the old prime cannot divide either side at any later 6-lattice displacement strictly between 0 and that prime minus 2. This rules out retaining a large prime by tracking its identity on this population.
