# R69 finite-sample gate-aware cost tilts (floating-point diagnostics)

This is an illustrative numerical search on the lead's
X=2^24 finite-root sample, not a computation of the
hypothetical finite-palette asymptotic slopes, nor a
certified minimum or proof of any spectral inequality.
Input file: sample_leaf_weights_2pow24.txt (rounded
weights, SHA256
a64cbd03f364662a53fe95b2bae28d31f2e8b84eecd323ec82653b541fb6d8da).
Its 187525 leaf labels have total initial weight
1.0100409850038163 and max 0.3154887114576322.

## 1. Tested-leaf costs individually, all other costs common

For each tested prime t|M alter the leaf cost by d_t;
for all the remaining actual leaf labels use the same
compensating tilt

    d_0=-sum_(t|M) z_t d_t / sum_(s not tested) z_s,

where z is the initial rounded sample weight. This
preserves the affine cost constraint with the sample
slope proportions (which are proportional to z).
The tilted leaf weight is z_t exp(-d_t). This is
only a low-dimensional subspace of the full
critical costs. The numerical search restricts
weights to <.8 (and additional loose finite cost
bounds), includes the exact zero states in the CRT
transform, and approximates the absolutely
convergent Euler logarithm by 96 terms for the
non-tested leaves.

Script: residue_comb_cost_optimization_sample.py,
SHA256
6003200284457fb96a74958715e384868ea45e333e87b3fe34583ca133ffb06f.
SLSQP with the analytic derivative of log comb
spectral radius from numerical left/right Perron
power iterations; finite-difference checks of
the starting gradients agree within 4.91e-11.

    Gates            initial B     tilted B      tilted total Z
    5,7              1.552235407   1.474434743   1.033731150
    5,7,11           1.417929428   1.347870605   1.033894689
    5,7,11,13        1.312788154   1.249350276   1.033787489
    5,7,11,13,17     1.235323656   1.176802188   1.033450685

For M=85085 (five gates), the individual tested
cost changes in this search, in the displayed
prime order, are approximately

    (.24993822,.11218250,-.02525703,-.05788323,-.11449544),

with all other costs shifted by -.26854461.
The tilted tested leaf weights are approximately

    (.24571804,.15502561,.08483483,.07551196,.04730434).

The numerical optimizer reports successful
termination. The final gradient vector is
of size about 3.3e-7 in sup norm. None of
these runs found comb radius below one.

Reproduce in the same sample directory
configuration with, for instance,

    OPENBLAS_NUM_THREADS=1 python residue_comb_cost_optimization_sample.py
    OPENBLAS_NUM_THREADS=1 python residue_comb_cost_optimization_sample.py 5 7 11 13 17

## 2. All occupied CRT leaf residue groups, common tilt per group

For a small modulus also allow a separate cost
tilt for every occupied leaf residue class.
Within each class all leaf labels share the
same tilt, preserving their identity in
the Euler factors. The sample affine cost
constraint is imposed exactly in the numerical
parameterization up to floating error.
The search again has finite tilt bounds and
all weights <.8. This does not cover arbitrary
individual leaf costs, even for the finite sample.

Script: residue_group_cost_optimization_sample.py.
Its gradient uses the adjoint monoid transform
and the analytic derivative of the exact
comb operator, with finite multiset-log tail
truncated at 96 terms. A random feasible
directional finite-difference check at the
start agrees within 2.19e-11. Relative to
Section 1:

    Gates       residue groups    tilted B       tilted total Z
    5,7               17          1.472010252    1.034736818
    5,7,11           139          1.346145444    1.034733014

The weighted cost residuals are about 3.5e-18
and 1.4e-17 respectively. Both runs report
successful numerical termination. The extra
improvement over tested-leaf-only tilting
is small in these two cases. No larger
full-group optimization was attempted.

The occupied leaf groups reflect a genuine
arithmetic support restriction, not a choice
to randomize unit residues: if a leaf belongs
to a terminal pair different from those of
the tested primes, its signed residue avoids
both 0 and 2 at every tested prime. Its partner
has signed residue 2-r and is also prime.
For a leaf multiset together with internal
children (all units), the output coordinate
equals 2 mod a tested ell exactly when the
direct leaf label ell occurs. The full
monoid Euler/gate retains this condition.

The only conclusions from these diagnostics
are that minimizing the scalar total leaf
mass is not the same numerical objective as
minimizing the gated comb radius, and that
the explored finite-sample subspaces improve
the radius but not below one. The state-
dependent nonlinear upper supersolution
and stationary-flow certificate are separate
rigorous theoretical tests. Neither finite
sample optimizer is asserted to establish
a result for the actual asymptotic problem.
