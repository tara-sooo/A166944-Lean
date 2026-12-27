# Genuine Chen first moves: an exact least suffix and a wider original-legal suffix

Here both the distant-label Chen origins of [the bridge](round-02/chen-boundary-bridge.md) AND the original rule (label at most the square of the least label) are genuine. What changes is the inspected cut: it is a specified distance below the *true first landing*, rather than putting the birth in the old far upper strip above a common cut. This is not a bound for the old full boundary.

Put L=log X, H=log L, T=kappa L with kappa small and fixed. Under finitely many twins the previous Chen input supplies N>=cX/L^2 different genuine origins x, with x-1 prime and x+1=rt, r,t prime, X^tau<=r<=X^(1/2-epsilon), t>r, for fixed tau,epsilon>0. The base dyadic version permits any fixed tau strictly below 3/11. All new estimates on the high-terminal numerator hold on this subpopulation whether or not twins are finite; the quoted lower supply and the disappearance of true twins use the hypothesis. The first genuine least step of length d(r)=r-e(r) lands at y=x-d(r), so y=e(r)-1 mod r. Let J=y-h with physical six-grid height S<=h<=2S. The step is internal and has polynomial length. Subsequently any internal label is at most 2S+O(1). Use the usual scale margin for w, above the small-factor bound for every composite neighbor. No internal option means an actual forced crossing or an actual twin.

## Exact least paths: every single origin

Take S=c1 T L/H, with c1 sufficiently small. Give the program the genuine field through T (wheel M<=X^(2kappa)). Execute all actual least moves of label <=T, including the geographic stopping test, on that field. When none certifies the result, scan above T in increasing order through the largest possible internal label. Move by the first hit, or stop on a miss. Equal displacement sizes do not cause ambiguity: d(p) is nondecreasing on the primes, so any smaller internally usable prime has been checked. Evaluate previously exposed primes at their actual values.

Each successful above-T scan, even a repeated label, displaces by at least T-1. Thus the number of scans is at most 2S/(T-1)+1, including the terminal miss. Each costs at most log(2S+O(1)), so their total log charge is at most C c1 L. The intervening true movements of label <=T are determined exactly by the low class at no additional cost. Every origin thus closes its full genuine least descent to this actual cut with a small charged record. No probability argument and no artificial stop are needed.

## Wider original-legal policy: S comparable to L^3/H

Let S=c2 T^2 L/H. This policy need not choose the least edge, but EVERY move obeys the original square inequality. Retain all genuinely revealed positive primes together with the initial complete small field.

1. If a known internally usable label exists let q be the least *known* such label. If q<=T^2, move by q for free. If the actual least is <=T it is known and internal, by monotonicity, so it equals q; otherwise q<=T^2 is legal.
2. If this known q exceeds T^2, scan the unpinned primes below sqrt(q) in increasing order. A hit gives and uses the true least. A miss certifies that q is legal: take it, displacing more than T^2-1. No smaller known prime is being ignored.
3. If no known internal label exists, scan unpinned potentially internal primes upwards and use the true least at a hit. A miss is a genuine terminal.

Count all scans in 2 and 3, not the freely executed finite runs in 1. Stop the program with a separately labeled abort at K=floor(c3 L/H) such scans; choose c3 small for the conductor, then c2 sufficiently small relative to c3. In the auxiliary independent field, after at most K past scans each unpinned p>T is uniform on the complement of at most 2K excluded residues, independently over p. Offsets, known-only moves and comparisions with J are fixed by the descriptor and h. No known prime forces a hit within the range we inspect in 2 or 3. Hence at every scan, regardless of its type, the probability of a miss is at least

    product_{T<p<=2S+O(1)} (1-2/(p-2K)) >= eta>0.

Indeed 2K=o(T), K sum_{p>T}p^(-2)=o(1), and log T/log(2S) tends to 1/3. Each miss either finishes the route or displaces it by more than T^2-1. At most 2S/(T^2-1) moving misses can occur. Before termination the miss indicators stochastically dominate Bernoulli(eta) trials (or apply conditional exponential Markov); pad with misses after termination. Choose 2S/(T^2-1)<eta K/2. Survival for all K scans has probability <=exp(-c4 K). Their capped log charge, including negative scans, is at most K log(2S+O(1))=O(c3 L). No failure of the square inequality was ever classified as a genuine endpoint.

## Transfer and the amount of genuine origin weight reaching polynomially rough terminals

For each fixed h, neither postlanding program uses r. As in [the charged-conductor calculation](round-02/adaptive-chen-conductor.md), each capped descriptor has a nonnegative Bonferroni upper polynomial. Summed over all descriptors and low classes, the absolute expansion cost is <=X^delta0, with delta0 arbitrarily small by choosing the constants. Here the search between T and at most C T^3 has only a bounded number of log-doubling bands. With j active sites in a band the true product survival is >=exp(-Cj) for the unpinned places since 2K=o(T). Even Bonferroni degree C(j+log(2H)) approximates this positive main term from above to relative 1+O(H^-2). There are at most (CS)^K words including misses and positive signs. Total cost is the wheel times exp(O(K log S)+o(L)). Queries ending at a previously known positive charge their cutoff, not a duplicate independent pin. Geographic comparisons need no extra information once h and the physical offsets in the descriptor are known.

The mark imposes y=e(r)-1 mod r, disjoint from the cheap primes. Sum main terms over r using sum_{X^tau<=r<=X^(1/2-epsilon)}1/r=O(1). Integer progression rounding costs O(X^(1/2-epsilon+delta0)). Even on discarding all other Chen tests, on the wider policy the actual r-marked origins aborting number O(X exp(-c4 K)+X^(1/2-epsilon+delta0)), negligible against N. This holds for each fixed h. The narrow least policy has no aborts.

On any completed descriptor v=y-D, 0<=D<=2S. At a genuine Chen birth both x-1 and x+1 have no prime smaller than X^tau. If p(v)>X^theta, for any fixed theta>0, the four forms

    y+d(r)-1, y+d(r)+1;  y-D-1, y-D+1

therefore avoid the unseen band 3S<p<X^zeta, where fixed zeta is small below tau and theta. For each fixed descriptor and r they have four distinct residue roots except possibly at divisors of Delta(Delta-2)(Delta+2), Delta=d(r)+D. These are nonzero and of polynomial size, and the sum of 1/p over exceptional primes >3S is O(L/(S log S))=o(1) uniformly. The possible coincidences cost only a bounded factor. A nonnegative Selberg upper square of small power level therefore has mean O((log S/L)^4)=O((H/L)^4), with additional absolute class cost X^zeta1 for arbitrarily small zeta1 by choosing zeta small enough. Explicitly the dimension is at most four. In the unrestricted positive Selberg mass the expected log d is O(zeta L); Markov retains at least half its mass up to the square root of the level. Multiply by the old nonnegative upper polynomial on disjoint primes. Each old descriptor retains its OWN model probability up to a bounded factor, and the sum is at most one before approximation. The prescribed r-pin is disjoint from both sets of places.

Consequently on EACH fixed relative landing height h the number of genuine Chen origins completing at polynomially rough true sites is

    O_theta( X H^4/L^4 + X^(1/2-epsilon+delta0+zeta1) ).

The proportion of the genuine supplied origins is O_theta(H^4/L^2); the wider policy's separate incomplete fraction is negligible. This counts actual inflows, not distinct stopping coordinates. It includes true twin sites, whose least prime neighbor is itself of order X. Under finite twins essentially all the incoming weight at these cuts therefore reaches REAL low or medium forced crossings. Summing over h keeps true root multiplicities.

**Limits.** The cut is placed below the actual first landing. This is not an upper bound on low/medium mass for the original distant common cuts; here that mass is nearly everything. In the wider cubic-log collar the total genuine root-cut supply is at least of order XS/L^2, averaging S/L^2 over macroscopic cut coordinates. It need not be uniform in J; no claim compares it to the number of distinct terminal coordinates. Mergers have not been excluded. There is no twin-prime conclusion, nor a cheap reading of the original far suffix.
