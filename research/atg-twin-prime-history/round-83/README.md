# Round 83 — common dynamics, actual local repair and the surviving prime comparison

Parent round: R82, d2cc4ef68cb1256335216547210105204879b660.

The two original conjectures are not proved. This round opens the common-theory direction while retaining the genuine prime-comparison work.

## Positive theorem on ordinary Collatz
The routing manuscript proves a finite affine confluence certificate for the paired ordinary accelerated trajectories starting at m and 6m+1 for Haar-almost every 2-adic m. The finite-time failure bound is O(sqrt(log N/N)), hence for density-one positive integers at N comparable to half log_2 X. The proof uses conditional Haar parity words, a fair mismatch random walk, quantitative return times, and a Foster drift estimate for the aligned integer difference. The result repairs the extra relaxed move for almost every starting integer, not every starting integer. In particular it does not prove ordinary Collatz. The paper proof was independently checked. The relaxed theorem is an external public result, not rebuilt here.

## Common framework and strict obstructions
- Rewriting quotients and persistent rank: rank one for the ordinary Collatz orbit quotient is the Collatz target; infinite rank of the prime-history terminal quotient is the twin-prime target. The real nonterminal arrival map fails compactness exactly when there are infinitely many twin pairs; the positive lower essential norm uses classical Linnik, with the stronger GRH bound separately identified. Genuine near-full unary prime chains also show that its Cesaro/Abel strong convergence cannot be replaced by operator-norm convergence. Ordinary Collatz has a parallel raw nonuniformity from even towers.
- Finite exact affine and rational charts cannot simulate both path dynamics through six-unit prime-cofactor slopes: the 2- and 3-adic valuation cocycles telescope.
- Denominator-persistent affine systems admit checkable finite two-ended resource certificates; hidden prime divisors need not persist, and true prime endpoints plus any fixed local residue data do not certify prime intermediate vertices. A common strict scalar potential decreasing on ordinary Collatz and subharmonic on actual prime descent is obstructed by the concrete 23-to-5 chain.
- The separate complete-additive potential obstruction is an unconditional finite contradiction already in five odd accelerated moves.
- The killed-arrival Hilbert certificate, exact projection properties, and raw height-power spectrum are derived with actual kernels; no unproved nonarrival mass is silently discarded.
- The finite observation and stopped-transport work measures the finite precision barrier and provides real long non-descent populations, without inferring divergent positive integers.
- The arithmetic manuscript continues the original ATG signed comparison. Its s-relative arbitrary fixed powers apply only to the retained separated nonraw terms, not to the full physical post-Cauchy Fourier tail or the signed residual at precision s^-2. The direct long-h nonunit removal is a genuine absolute estimate.

## Formal checks
Both author/lead and independent auditor used Lean 4.33.1 (819816b2e0a3bf), -j1 -DwarningAsError=true -E hasSorry, exit 0:
- RelaxedLocalRepair.lean: six finite/conditional declarations, all axioms among propext and Quot.sound.
- CollatzAdditivePotentialObstruction.lean: eight declarations, no axioms.
The real Haar probability argument, operator/analytic manuscripts and asymptotic theorems are paper-level mathematics, not these Lean checks. All manuscript proofs were independently reviewed, with the scope restriction stated above. An omitted prime pair's smaller endpoint is a permanent failure of any lower-jump rule with eta<1 unless the pair is included in the boundary.

No implication between the original two open conjectures is established. Full natural-scale signed comparison or an independent positive supply of new terminal pairs remains necessary for the twin-prime objective.
