# A genuine three-site pencil for the shared conjugate coordinates, with a local gain and complete costs

Supplement to common-prime-both-local-lines.md. Take its actual common algebraic coordinates x=α/7, y=1−x for every root of every genuine prime polynomial, in one common splitting field. At the fixed place 2 every nonterminal root has v_2(x)=1/d, v_2(y)=0; at its high private prime p exactly m_p roots in its own block have v_p(y)=1/m_p and x unit. Only a fixed finite set S can contain denominators. This is not a prime-specific relabeling of original coefficients.

Use the order A,B,C and the shared **three-leg** tensor

    T(x)=e000+(1−x)e011+x e110.

Its x=0 specialization is an ordinary wire between B,C (A fixed); x=1 is a wire between A,B (C fixed); its leading coefficient at x=∞ is e110−e011, a wire between A,C (B fixed). At any nonzero x,y the generic tensor is a W tensor up to local invertible coefficient scalings and basis flips. Its support is tight. In particular at a unit equilateral triangle its geometric price is at least W h(1/3)>log2, where W=3/2, h(t)=−t log t−(1−t)log(1−t): use the uniform distribution on its three terms and the Strassen tight-support monomial asymptotic subrank theorem (as stated in Christandl–Vrana–Zuiddam, [Graph tensors, thm. 1.37](https://arxiv.org/abs/1609.07476)). Each of the three exact specializations has price log2. Hence this is a true nonflattening line with three different lower-price specializations. This does not assign a conjectural exact geometric price to the equilateral W.

## A geometry with an exact genuine local gain

Place A between B,C on a line, |AB|=c>0, |AC|=b>0. Then W=b+c. Trivially-valued H(T(x))=(b+c)log2 for generic x,y≠0: the restriction A=0 gives the long B,C wire with nonzero weights (1,y), while the generic W tensor has border rank 2 (the standard first coefficient of (e0+Z e1)^{⊗3}−e0^{⊗3}); degeneration monotonicity follows from the usual coefficient-of-many-powers argument for H. Thus the two bounds coincide without assuming an exact W value in a noncollinear geometry.

At a finite place let s=−λ log|y|>0 so x is a unit. Put a 2-wire between A,B and a weighted wire with entries (1,y) between A,C. At A contract their two local bits (b0,c0) via

    (0,0)→e0,   (1,1)→e0,   (1,0)→x e1,   (0,1)→0.

This is integral and gives exactly T(x). Consequently

    P(T(x))≤c log2+b log(1+exp(−s/b)),
    H(T(x))−P(T(x))≥b log(2/(1+exp(−s/b)))>0.

This applies to the actual private root marks just established, with s=λ log p/m_p. It is a genuine gain for the three-leg tensor, not just the loss of its collapsed flattening. Conversely the A=0 restriction also gives P≥(b+c)log(1+exp(−s/(b+c))), so the local deficit is at most s/2. The exact lower gain tends to s/2 as b→∞ for fixed s. At a place with y a pole, x=1−y has the same pole of magnitude a=λ log|y|>0. Prepare with the short weighted A,B wire (1,x), the ordinary A,C wire, and change the (1,1) readout to (y/x)e0 and the (1,0) readout to e1. This is integral and gives

    P(T(x))≤b log2+c log(1+exp(a/c)).

This is a complete local comparison for the positive private y-mark and the negative fixed-S pole with the same geometric H. At the actual fixed 2-place where x is small the x=0 specialization is the long wire, so this particular geometry does not give a positive gap there.

## All finite pole and arch charges in this geometry

To avoid treating discarded denominator places as a gain, use [December 14 A5](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex) on D·T(x), with a rational integer D clearing all coefficients in the (common splitting) field. Deform by S(V)=D[e000+V e011+(1−V)e110], specializing V=y. At a denominator place, assign V negative weight −v and mass λ log|y|/v, log radius 0. The finite Gauss norm bound is log|D|, and the preceding negative-weight two-wire construction works verbatim in the Gauss field. Thus its contribution tends to λ log|D|+a/2 as v↓0, using c log((1+exp(v/c))/2)/v→1/2.

At infinity for |y|<1 assign positive w and mass −λ log|y|/w, radius 1; the positive-weight construction gives credit tending to −λ log|y|/2. For |y|>1 assign negative weight −v and mass λ log|y|/v, radius 1; its penalty tends to λ log|y|/2. For |y|=1 use no state. On the unit circle the Frobenius norm of S is ≤|D|√6. Hence the full infinite-place contribution in the respective small-weight limit is at most λ(log|D|+(log6+log|y|)/2). All base scalar D contributions cancel by the rational/number-field product formula with the actual local degree weights, leaving for the remaining finite places the A5 bound

    Σ_(not denominator) n_v E_v[H(T)−P(T)]
      ≤ (λ/2) log6 + (λ/2) Σ_(not denominator) n_v [−log|y|_v].

This uses the product formula for y, not a license to discard its poles. It shows the precise order-1/2 budget: the explicit positive loss from the actual private marks approaches, but cannot exceed, this mean valuation portion. The common 2-mark in the chosen long edge cannot supply the missing extra gain. For a product/direct sum of these root tensors, the stated additive/soft laws and all scalar weights must be retained; no excess is claimed by concatenating separate readings.

The noncollinear W has three cheap specializations, so an exact noncollinear simultaneous price exploiting both genuine marks while cheaply transmitting S-places remains a conceivable different route. The available tight lower bound and the ordinary soft/sum upper bounds do not give it. The result here is a strict, verified local three-leg gain on the actual shared conjugate input, and its complete compensating A5 cost, not a twin-prime proof or a universal impossibility assertion.
