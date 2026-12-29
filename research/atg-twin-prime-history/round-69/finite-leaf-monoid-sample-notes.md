# Round 69: finite sampled leaf weights and a residue-monoid probe

Exploratory computation only. The integer occurrence counts below are exact for their finite specified samples. The entropy, optimized weights and monoid calculations use floating point, the terminal palette is only the labels observed in these samples, and no rigorous bound on limiting leaf slopes or an actual convergence/divergence conclusion for infinite prime histories is inferred. The theoretical necessary/sufficient finite monoid criteria are in the independent Round 69 mathematics manuscripts.

## Exact finite count and the sample weight assignment

`leaf_entropy_probe.cpp` sieves smallest prime factors through 2X+3. It starts visit multiplicity one at each actual prime in (X,2X], then goes down the actual prime list. At a true terminal (its signed neighbor D=p-2e is prime) it adds this visit multiplicity to that terminal label. Otherwise it sends the whole visit multiplicity to each literal prime factor of the actual D, including repeated factors. Strict descent of nonterminal children means this is exactly the aggregate of all the individually unfolded finite stopped trees; no sampling of the child factors is used. The sums in the output are unrounded integers, and a finite list of terminal labels may include a label at the upper endpoint of the sample.

Let R be the total literal leaf occurrences, R_t the count at t, L_sum the sum of log p over the exact root dyad, A_sample=R/L_sum, pi_t=R_t/R and H_sample=-sum pi log pi. We calculate floating approximations to

    Z_sample=exp(H_sample - 1/A_sample),  z_t=Z_sample*pi_t.

At X=2^22 there are 268216 primes, 1231614 leaves and 56550 distinct terminal labels observed. At X=2^24 these are 985818, 4914840 and 187525, respectively. The two A_sample estimates are about .293729 and .292931, the count entropies are about 3.40111 and 3.42377, and Z_sample is about .996621 and 1.010041. At the larger sample max z_t is about .315489 (label 5). This count-label entropy is not the path-occurrence entropy used in R63. The indicated generic unordered scalar sufficient threshold at the larger sample is only about .061, far below the sampled Z. These observations do not certify any limiting values or a finite palette.

## Finite monoid transform and numerical scope

For selected known terminal prime gates, the ring R=product F_l with its MULTIPLICATIVE monoid (including zero in each component) is used. Signed label residues are e(t)t. A proposed internal output has signed residue 2 minus the product of child residues; keep it only if its output is a unit in each gate. There is no claim that an allowed residue node is an actual prime. Using terminal primes as gates ensures any true nonterminal prime is a unit there.

`finite_monoid_probe.py` uses the invertible local multiplicative transform: one row is the constant 1 on all residues, and the other l-1 rows are the multiplicative characters on F_l^* extended by zero at zero. Their tensor product diagonalizes monoid convolution; invert the ordinary unit character DFT and obtain zero's coefficient by subtracting the sum of the unit coefficients from total mass. Power pushforward k>=1 acts as a reindexing chi -> chi^k. The direct small M=35 convolution and power-sum check in the script compares to explicit finite sums, within floating-point tolerance. This confirms the implementation on that small test, not a numerical proof with error bounds for large gates.

The program constructs the exact-leaf-multiset generating formal series approximately, by summing its log up to power 35 and using the tensor transform, then calculates two exploratory nonlinear iterations: an exponential-in-internal-weights LOWER approximation (ordered internal multiplicity divided by its factorial), and the UPPER envelope with internal repeat bound rho^2, using powers k<=14 in that latter numerical expression. Neither truncated numerical value is represented as a certified interval upper or lower. It also iterates the actual comb-subgrammar linear operator Gamma((E_L-1)*v) from the all-leaf internal seed, as a spectral-rate probe on the reachable states. Each float iteration is stopped when total mass exceeds 20, becomes nonfinite, or appears stationary; the displayed step that crosses 20 may be much larger. No divergence proof is inferred from this stopping rule.

Using the X=2^24 sample weights, the approximate comb growth rates for the successive gate products are:

| terminal gates | modulus | final numerical growth ratio |
| --- | ---: | ---: |
| 5 | 5 | 1.760434 |
| 5,7 | 35 | 1.552235 |
| 5,7,11 | 385 | 1.417929 |
| 5,7,11,13 | 5005 | 1.312788 |
| 5,7,11,13,17 | 85085 | 1.235324 |
| 5,7,11,13,17,19 | 1616615 | 1.171170 |

All six tested numerical ratios are above one, declining with more residue gates. In particular this exploration DOES NOT exhibit a convergent weighted finite residue grammar at the sample weights. The lower-envelope nonlinear mass sequence even at modulus 1616615 is approximately .6973, 2.0578, 10.829, 80794.6. The observed decrease of comb ratios is not an extrapolation to untested gates; it does not prove divergence of any actual prime-weighted series or rule out a new actual proof method. The original sample weights are rounded real approximations, not certified true terminal slopes.

To reproduce the finite counts and the exploratory computation, use `sh replay_leaf_monoid_sample.sh 6` from this directory (C++17, Python 3, NumPy). The script regenerates the bulky temporary weight list, then removes it. `leaf_monoid_sample_replay.txt` is the observed clean run output, timings are not expected to be invariant and the final decimal places depend on the numerical environment. Neither tool output nor theorem statements substitute the sample for the actual limiting terminal palette.

The sampled Z is optimized only for total atom mass, not for the residue-specific comb operator. To illustrate that distinction, `comb_weight_tilt_probe.py` explores one real parameter using the five-gate modulus 85085. Put h_t=1 if t is one of the five gate terminal labels, and zero otherwise, then subtract its sample pi-weighted mean. The perturbation z'_t=z_t exp(-epsilon h_t) preserves the sample constraint sum pi_t log z'_t = sum pi_t log z_t exactly as algebra (and to floating precision in the output). It penalizes the chosen gate labels for epsilon>0. The observed comb growth ratio falls from about 1.235324 at epsilon=0 to about 1.191955 at epsilon=.5, with total atom mass increasing from 1.010041 to 1.039440; the tested ratio rises again by epsilon=1. This finite grid is not a global optimization or a proof of infeasibility. The script and output document only the distinction between total-mass and residue-specific objectives that is treated theoretically in the separate convex-dual manuscript.

## Exact finite-sample comb obstruction at the first three moduli

To separate an exact finite assertion from the rounded weight and spectral probes, `exact_sample_comb_columns.py` uses the SAME exact sampled occurrence counts R_t at X=2^24 but the **different rational weights** z_t=R_t/R, with total atom weight exactly one. For each M=5,35,385 it calculates all nonempty leaf multisets of sizes at most 8 on the finite multiplicative residue monoid. Write C_k for their integer coefficient vector before dividing by R^k, and P_j=sum_t R_t^j delta_(r_t^j). The exact finite Euler recurrence is

    C_0=delta_1,     k C_k=sum_(j=1..k) P_j * C_(k-j).

This follows by differentiating the formal product of (1−s R_t delta_(r_t))^(-1), and the implementation checks each coefficient division is exact. With the common denominator R^8, the truncated comb column at unit state a is the integer sum of `sum_(k=1..8) R^(8-k) C_k(s)` over residues s for which 2−a s is a unit. This counts only a genuine subset of the allowed finite grammar and therefore is a lower bound on its full comb column. The exhaustive exact comparison finds that **EVERY unit column is larger than 1** for these three moduli. The least normalized columns are approximately 1.662067, 1.274251 and 1.009034. At M=385 the exact numerator is

    343542798425651219860593458300659714647366489596403677

and the exact common denominator is

    340467038716245839445968543029337263204997529600000000.

The numerator is strictly larger; no floating-point decision is used. A nonzero initial all-leaf internal configuration exists (include one known terminal leaf for each gate, with an added leaf if needed to ensure at least two). Iterating the truncated comb maps its mass by at least the strict minimum column factor, so even this subgrammar has divergent total series at these specified finite-sample rational weights. This is a rigorous **finite arithmetic countertest for a proposed formal grammar majorant on sampled weights**, not an obstruction on the true limiting slopes, unknown terminal labels, or actual prime grammar. It is stronger in exactness, but not a prime-theorem claim, compared with the rounded-weight six-gate spectral probes.

A separate floating probe now also evaluates unit-column minima/maxima/means using the expansion of the local keep indicator 1_(b != 2) into multiplicative characters and the constant row. `finite_monoid_columns_output.txt` gives the observed results. The six-gate approximate minimum is .6252 while the reachable comb growth ratio is still about 1.17117; hence a minimum-column obstruction cannot simply be extrapolated to all these larger moduli. Neither the mean nor this minimum is being represented as the spectral radius.
