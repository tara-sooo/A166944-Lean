# The upper content and signed residual on exactly the same prime roots

This is a supplemental comparison, not a new twin-prime lower bound. It uses the genuine Round 03 signed-transfer and T_7 estimates, and the Round 10 upper-content observable.

For p∈(B/2,B] prime with p≡23 mod30, put D=p+2, E=E(p)=gcd(D,M(p)), R=D/E. The eligible neighbor is composite (5 divides it and D>5). By the actual multiplicative envelope, E is exactly the factor of D supported on the upper twin primes U, including multiplicities. R has no upper-terminal prime factor. The ordinary projective heights satisfy h([p:M])−h([D:M])=log E, because p is not upper and hence gcd(p,M)=1, while M≥D>p. The finite integer kernels (without real logarithms) are `UpperContent.lean`, namely `projective_ratio`, `support_content`, and `projective_content`.

## 1. Exact positivity of the residual comparison

Let T_7 be the actual seven-trace statistic at t_0=1/32 of `round-03/seven-traces.md`; it is completely additive and nonnegative, with T_7(u)=0 for u∈U. At our sign-minus prime p, the difference T_7(p)−T_7(D) is just the local root closure contribution to the polynomial log series. If d(p)>7 this is zero. If d(p)≤7, the local estimate in the proof of Round 03 (8) says its leading value is −e(p)x_p=x_p>0 with absolute truncation error <x_p/6, where x_p=2t_0^{d(p)}/M(p). Hence the same difference is positive. In particular for ALL of the actual prime roots in this population, without a d(p) exception,

    T_7(p) ≥ T_7(D) = T_7(R),
    f(p)=exp(−βT_7(p)) ≤ f(R).                         (C1)

The root sign is essential for this exact inequality; it is not a claim of equality for the opposite admissible sign.

## 2. The weighted content moment under finite terminals (and κ=0)

As in (N3) of `NO-PALETTE-RESIDUAL-TRANSFER.md`, if κ<1 then one can fix s<1 and sufficiently large fixed β such that C_s=Σ_(n,6)=1 f(n)/n^s <∞. In particular Σ_{n≤x}f(n)≤C_s x^s. This follows from the actual Round 03 signed-transfer prime estimate and the Euler product for the nonnegative completely multiplicative weight; no independence of E and R is invoked.

Fix Y=B^σ, 0<σ<5/12. The map p↦(E,R) is injective because p=ER−2. Use (C1) to upper bound the weighted capped content on the very same roots by

    W_β(B,Y) := Σ_p min(E(p),Y) exp(−βT_7(p))
       ≤ Σ_{a∈U*,a≤B+2} min(a,Y) Σ_{r≤(B+2)/a,(r,6)=1} f(r)
       ≪ C_s B^s Σ_{a∈U*} min(a,Y)/a^s.                 (C2)

We have only enlarged this positive sum, not treated content and residual independently in a lower bound.

If U is finite of cardinality r, each fixed ratio shell [X,2X] of supported products contains O_U((1+log X)^(r−1)) integers: fix r−1 exponents and the last has only O_U(1) choices. Summing the shells below Y with weights a^(1−s), and the shells above Y with weights Y a^(−s), gives

    Σ_{a∈U*} min(a,Y)/a^s ≪_(U,s) Y^(1−s)(1+log Y)^(r−1).

Thus W_β(B,Y) ≪ B^{1−(1−s)(1−σ)} L^(r−1). On the other hand the unweighted content mean result in the main note gives Σ_p min(E,Y) of order B L^{r−1} when U is finite. Therefore on the same actual prime population *tilted by min(E,Y)*, the relative weight of roots with T_7(p)≤c L is polynomially small for sufficiently small fixed c>0: multiply the weighted upper bound by exp(β c L) and choose β c <(1−s)(1−σ). In particular the positive unweighted content moment is not a lower bound for low signed occupation, even on a tilted common population.

For arbitrary κ<1 and any a_0∈(κ,s), S_(a_0)=Σ_{a∈U*}a^(−a_0)<∞. Both the a≤Y and the a>Y summands in (C2) are at most Y^(1−s+a_0) a^(−a_0). Hence

    W_β(B,Y) ≪ C_s S_(a_0) B^{s+σ(1−s+a_0)}.           (C3)

In particular under κ=0 choose a_0>0 sufficiently small that σ a_0<(1−σ)(1−s). This gives a power saving for the weighted capped content even if the true upper-terminal set is infinite of exponent zero. A lower supply of W_β(B,B^σ)≥B^{1−o(1)} for the relevant fixed β would contradict this, but such a genuine no-palette lower bound has not been proved. Since β is selected using the signed transfer, an unweighted statement or an uncontrolled β↓0 limit cannot replace it.

These inequalities show how the exact content readout can be coupled to the positive seven-trace residual, at the same shifted prime and without any factor-recovery claim. They do not establish new twin primes.
