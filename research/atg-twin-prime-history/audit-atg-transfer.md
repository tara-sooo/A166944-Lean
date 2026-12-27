# Which external ATG statements actually see this history?

Independent audit, 2026-12-27. Paper deductions only, not a proof of twin-prime
infinitude. The quoted preprints are used for their stated hypotheses; this note
does not independently verify them. Conclusions below concern particular numeric
inputs/comparisons, not the impossibility of using ATG.

## Unit-exponent products and radicals: actual composite controls

Let X,w,L be the existing good-cut scales. At a two-polynomial-mark origin
u in the arithmetic graph, both neighbors are X^(3δ)-rough and have a named
prime divisor at most X^(6δ), much smaller than u. Both neighbors are therefore
**composite**. This includes the relay of the growing fork ladder, where the paper
supply is at least (w/L²)exp(-C(log log L)²) with the designated prefixes and
window exits physically separated between roots.

Put y=X^(3δ). In a macroscopic slab of length O(X), the number of positions
where either y-rough neighbor is divisible by any prime square is

    O( Σ_{y≤p≤C√X} (X/p²+1) ) = O(X/y+√X).

This bound uses a union count over all integers in place of the primes in both
sums and remains valid after selecting any family of relays. On all but a
vanishing fraction of cuts this discards a vanishing fraction of the stated
family: each position is in O(w) cuts out of order X, and the polynomial
saving dominates the subpower-of-logarithm cost. Thus on a positive fraction
of the same good cuts there are still far more than w/L³ relays with **both**
neighbors squarefree as well as composite. For P the product of primes of
valuation exactly one, their P(u−1)P(u+1) equals u²−1 exactly. With u a
multiple of six the neighbors are odd, coprime, and
rad(2(u−1)(u+1)) = 2(u²−1). These are the same maximal side products one
gets from a true twin center. Consequently the scalar lower bound in the
[Erdős–Mollin–Walsh application](https://github.com/openai/math/tree/main/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026)
or the single radical in the application of abc to (u−1)+2=u+1 cannot,
from their sizes alone, distinguish the two possibilities. No claim about the
centers being the ultimate endpoints of the routed family has been made.

## Spectral approximation: distinguish a mark from a target

In [Absolute spectral height inequalities on the projective line](https://github.com/openai/math/tree/main/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026),
Section 2.1 (Theorem 2.1), each finite place has **one** rational flag row
and one weight there. Marks can vary with the frequency; powers of that prime
relate slots testing the same input. The sum of mass assigned to each
projective line has to be at most half the total. This applies in particular
to rational marks; the unconditional-weight version in Theorem 3.3 explicitly
requires nonrational marks. A construction in which different edges over the
same prime target different incidence addresses does **not** license adding
them as different places. One must put their tests into the data of a single
comparison, or sum separate comparisons with all the separate costs.

For an isolated order-one slot, in the flag coordinates the displayed local
reading is min(z w/2, ν(t)−z w/2), at most ν(t)/2. If all targets are reduced
to 0 by taking rational differences t=a/b in lowest terms, the simple tally
of positive finite valuations is exactly log|a| by unique factorization.
Repeating separately on several differences repeats their costs. Higher-order
or common-slot gains are not ruled out by this observation. The theorem
defines them using successive layers of a shared lattice; simply observing a
high ordinary p-adic valuation at many different vertices is not itself an
evaluation of those layers. Finally, the CRT incident-coordinate construction
and its rational height bound are valid without assuming absorption. To
contradict full absorption requires an additional input actually forced by
common stops or long mergers.

## The one dense crossing block under unimodular changes of basis

For the four-leg exposed array T(C) with all d² coefficients c_ij nonzero,
flatten using one copy of i and one of j on each side. The d²-by-d² matrix is
diagonal with diagonal c_ij. Four local complex determinant-one changes act
by matrices of determinant one on each side of this flattening, since they
are Kronecker products. By the geometric-mean bound on the d² singular
values, for every such change g,

    ||gT(C)||_F  ≥  d ( ∏_ij |c_ij| )^(1/d²).

This holds also with determinant of absolute value one. In particular, local
integer unimodular basis changes, which also leave every finite-place
functional unchanged, cannot reduce the archimedean cost below the
uniform-entry local-loss budget proved in audit-square-valuation.md. This
statement is for one dense exposed block. New tensors formed by contractions,
simultaneously compared records, or several blocks mixed by unrestricted
basis changes are not covered by this argument.

For the [12/14 simultaneous adelic comparison](https://github.com/openai/math/tree/main/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026),
Theorem 1.3 compares the **expected** finite-place losses in a common law to a
Frobenius archimedean height. Since the previous single-tensor estimate holds
pointwise for every local functional, it also survives taking expectations.
It does not compute the correlation of readings on several tensors under
that common law.
