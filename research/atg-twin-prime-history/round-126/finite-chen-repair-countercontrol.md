# A genuine twin and a genuine semiprime-neighbor Chen root with identical four-arm finite repair records

The attached self-contained integer check gives two prime roots in the SAME half-slab (x=2^{40}), of the following genuinely different kinds:

    p = 549756575297,      p+2 = 549756575299  (both true primes),
    p' = 652835790401,     p'+2 = 652835790403 = 1129 * 578242507
                                                (distinct true primes).

Both cofactor primes exceed (x^{1/8}=32). Both roots are congruent to 761409 modulo (2^{32}=4096\,2^{20}), and hence are in the precise R125 progression. For the four actual starts (n,n+2,6n+1,6(n+2)+1), their first 20 parity words coincide, in the respective positions:

    10101000101000100110
    11000110001000100110
    11101000000011101110
    11001100001001101110

All four separate comparisons at deadline 20 fail (two physical comparisons per choice of (n)). Moreover all the actual starts eventually reach 1: the least common deadline for each of the two repair comparisons is 213 for the twin root and 185 for the semiprime-neighbor root. These are exact finite simulation results, verified by the accompanying trial-division and integer orbit check. They require no unproved asymptotic or Collatz assumption. Thus neither the common observed four-word finite record nor the eventual repaired status of both comparisons is by itself a test of the primality of the actual Chen neighbor. The eventual hitting-time values need not be equal between the two records; we do not claim a complete-history indistinguishability. The asymptotic statement (3) is separate from this finite twin example.

The checker uses trial division through the exact integer square roots. It separately verifies the product, the half-slab, the ordinary trajectories and the residue relation. Its result is deterministic; no probabilistic prime test or assumed density is needed.
