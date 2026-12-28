# Round 18 · Sharp positive counts without using twin-prime rows

We measure the original stabilized two-row matrix from [Round 16](../round-16/README.md) at the common temperature 1/log B on B/2<n<=B. Instead of asking only whether a single row crosses its maximal value, we count rows above a fixed level below that maximum. The twin-prime conjecture is **not proved**.

**Positive result on true primes.** Use only primes p=23 mod 30. Their potential partners are composite on **both** sides: 3 divides p−2 and 5 divides p+2. For every fixed finite set of r genuine endpoints containing 5, the number of these primes whose contribution from those places exceeds d (using >=) is of order
```
B^(1−s_r(d)) (log B)^((r−3)/2),   s_r(d)=−r log(2 exp(−d/r)−1),
```
throughout the range s_r(d)<1/2. The exponent and logarithmic factor have both a genuine lower and a matching upper. With the [102 pairs certified in Round 07](../round-07/Colours.lean), d=2/9 gives exponent 0.55531321941134… on this all-non-twin prime population. If all 204 known places are used, the leading log factor is (log B)^100.5.

**The missing bound.** On the *same population* use all places of the actual matrix, not a list of guessed places. A counting exponent at least 5/9 at this level is equivalent to infinitely many twin primes. The exponent means limsup(log count / log B), not a uniform constant at B^(5/9). The proved finite-palette exponent falls short by about 0.0002423361442, a fixed power of B no logarithmic factor can recover. Adding any fixed number of known endpoints narrows, but cannot remove, that gap. [Theorem, exact quantifiers, and modulus ranges](non-twin-prime-levels.md).

The d=2/9 estimate uses **OpenAI's published and formalized Dirichlet GRH theorem** [family 384](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/docs/384.md) in a standard progression estimate. It is not presented as a new unproved assumption supplied by the user. A separate d=1/5 version, with threshold exponent 3/5, stays within the [earlier fixed-support progression range](../round-08/progressions.md) and does not use 384.

**Further exact results.** [Ordinary integer shells](thermal-lattice-saddle.md) can require both inputs composite, down to a critical window with order (log B)^((r−1)/2) inputs on every dyad. [The positive exponential moment](critical-content-pressure-moment.md) gives exact Gaussian and capped constants and separates finite r from growth faster than every fixed log power. On the **same non-twin primes** its [uncapped constant](non-twin-prime-moment.md) is 4(π log B)^(r/2)/∏log q, without GRH or a polynomial S-part theorem. These are paper proofs. We did not recompile the external Lean formalization or claim any of the analytic estimates is a new Lean theorem.

The counts supply real prime rows and quantify exactly how far currently certified local data reach. We do not infer the missing lower bound from the distribution of existing places, from congruence of abstract histories, or from a numerical comparison of rounded exponents.
