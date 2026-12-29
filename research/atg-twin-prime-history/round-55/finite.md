# Finite checks, failure of a sign heuristic and reproduction

Run `sh verify.sh` here with the pinned Lean 4.33.1 and Python 3.10 or later. The script uses a fresh temporary output directory, builds the R02 history kernel and the three new modules with `-j1 -DwarningAsError=true -E hasSorry`, prints axiom dependencies and compares the entire output of [replay.py](replay.py) with [replay.json](replay.json). See [lean-replay.txt](lean-replay.txt) for the run with Python 3.12.16.

## 1. Statements checked by Lean

- [Visits.lean](Visits.lean) augments the six constructors of R02 with the list of all prime calls, retaining the original terminal list. Theorems `erase` and `lift` pass between the records and the original histories. Theorems `cutoff`, `below` and `triangular` give the proper factor bound and the leading occurrence followed by strictly smaller primes on any prime row. Theorem `independent` separates rational rewards by rows on their own support. It allows a separate choice of genuine row for each label. It proves neither a limit theorem nor a quantitative eigenvalue estimate.
- [Window.lean](Window.lean) proves `exactCalls` for **every** record of an integer at most 128. There is exactly one occurrence of 23 for $n=23,113,115$ and zero otherwise. In fact $D(23)=25$, $D(113)=115=5\cdot23$. Theorems `sound`, `inUnits`, `inPrimes`, `inPairs` check the trial test, range and two-prime membership, including possible partners up through 130. Theorems `small` and `negative` evaluate the exact cleared estimator. The integer lists come from an increasing range with filters.
- [Covariance.lean](Covariance.lean) checks the bilinear expansion for disjoint terminal and nonterminal contributions, removal of an outer product in a perpendicular direction, and the normalized increment after clearing denominators. Theorem `zeroRows` checks the exact mixture identity when terminal rows have value zero. Theorems `cleared`, `localSurplus`, `compare` check the variance numerator conversion, strict local diagonal surplus and comparison of two delayed sequences given step inequalities. The rational identities do not assert the analytic remainder estimates.

For explicit units, let $N,M$ be the two sample sizes, $s,t$ the first sums and $q,r$ the sums of squares, in the order primes then units. When $s\ne0$ the signed estimate of [variance-gap (2)](variance-gap.md) is

$$
      \frac{N[M^2(Nq-s^2)-N^2(Mr-t^2)]}{2 M^2s^2}.
$$

At $X=16$ this is $95/72$ for two twin starts. At $X=64$, prime 113 is the only positive prime row while 113 and 115 are the two positive unit rows. The prime variance is $12/169$, the unit variance $10/121$. There are three actual starts $71,101,107$, yet the estimate is **$-1547/121$**. This refutes a pointwise nonnegative-gap assertion on every dyad. At $X=32$ the prime mean is zero and the Python output reports a null estimate. No truncation at zero or sign selection is applied.

## 2. Larger finite computation

The program uses the least prime divisor through $2^{22}+2$ and evaluates all units modulo 6 through $2^{22}$ in increasing order. It cross-checks all three statistics through 8192 with a separate trial-division tree traversal. Each prime with a composite neighbour uses its actual two-factor split, with the other factor evaluated by complete additivity. The other two coordinates are the number of visits to either 5 or 7, and the total leaf count. Each has bounded terminal reward, a positive slope by domination of the lower-5 count, and the same variance identity. The projected column uses all three coordinates in that order and no fitted weights. It checks the exact Frobenius orthogonal decomposition for every dyad.

All finite numbers are computed as integers or fractions. The four estimates below are rounded to the nearest integer for display. Twin starts use the lower prime in the interval, even if its partner is outside.

| $X$ | Actual twin starts | 23 visits | Pair 5,7 | All leaves | Projected |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 262144 | 2071 | -14343 | 630 | 810 | 844 |
| 524288 | 3785 | -25723 | 1175 | 1530 | 1585 |
| 1048576 | 6965 | -46131 | 2274 | 2940 | 3037 |
| 2097152 | 12495 | -69447 | 4535 | 5524 | 5714 |

On the last dyad there are 140336 prime rows and 699050 unit rows. The 23 coordinate still gives a negative estimate. The projection is positive but misses more than half the pairs. Thus none of these data is being used as a numerical lower bound for the variance gap at arbitrarily large scales. The constants and onset of the paper asymptotics are unspecified.
