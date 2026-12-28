# Dyad-adaptive Cauchy reduction for a power-level second mask

This is a separate calculation following R27 `PARITY_TWOPOINT_LOG_ROUGH_TRANSFER.md`. It records a genuine removal of the *diagonal* power-level cost and a graph-lift correction, not the missing two-prime or fixed-power roughness result. Inputs are the actual primary paper, OpenAI, *Prime Predecessors with an Even Number of Prime Factors* (September 17, 2026), here P, pp. 26–33 and 14–21, and its companion *Weighted dilation graphs, smooth shifted primes and totient fibers* (September 24, 2026), here S. For the latter the primary source files inspected are `build/sections/02-transference.tex` and `03-ideal-kernels.tex` under the companion directory of https://github.com/openai/math/tree/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026 .

## 1. Changing the allocation target once per divisor dyad

Use the original parity-selecting weight and Theorem 6.1 notation: mn=2u+1, m~U, n~V, UV~x, x^{b*}<=U,V<=x^{1-b*}. Let B_d denote its bilinear sum with the additional mask `d|2u+3`, for squarefree d coprime to 6 (the omitted primes cannot divide 2u+3 on this weight).

For a dyad D<=d<2D with `1<=D<=x^{b*/2}`, change the smooth allocation target in (6.5) to

```
E=U/(D L^{K0}).
```

It is important that **the same E serves every d in this dyad**. This changes neither the smooth branch construction nor its fixed Fourier variation: E stays larger than a fixed positive power of x, and decreasing E preserves the available-logarithm inequality used in (6.6). All positive branches still have `E L^{-Cs}<=e<=E`, for original fixed Cs, and all group factors and the designated ordinary long prime remain in h, where u=eh. The old u_P tail deletion (6.4) now sums over d by multiplying the original rows by at most tau(2u+3). The tail mass itself is `<< x L^C exp(-c L^{3/5})`, and `A0<=L^C`. Cauchy with the fixed divisor moments of tau(2u+1) and tau(2u+3) bounds the sum of all deleted rows by `x L^C exp(-c' L^{3/5})`. The pre-Cauchy Fourier-tail estimates are likewise summed with these two fixed divisor moments and retain arbitrary log savings.

After a common separated branch/integral, write its analog of (6.11) with inner mask d, and Cauchy as in (6.13). Denote the nonnegative inner square sum by N_d. Its prefactor is `EV L^{Cp}`. The dyad cardinality is O(D), so

```
(sum_{d~D}|B'_d|)^2 <= O(D EV L^{Cp} sum_{d~D} N_d)
                     << x L^{-K0+Cp} sum_{d~D} N_d.                 (A)
```

This estimate includes the arbitrary sieve coefficients of absolute value <=1. It is used before summing the fixed-power Fourier variation, uniformly over each common separated term.

For the diagonal, writing v=mn, simply count possible d by tau(v+2). The original divisor argument (6.14) then gives

```
sum_{d~D} N_diag,d << L^C sum_{v~x} tau(v) tau(v-1)^3 tau(v+2)
                    << x L^{C'}.                                  (B)
```

The last estimate is fixed-moment Holder, and C' is independent of K0 and D. Thus the entire power-level divisor dyad costs no new power of x on the diagonal. Choose K0 large enough once to make (A),(B) arbitrarily small in the required log scale. A single-mask argument with the original E=U L^{-K0} would instead have lost D at (A).

## 2. Exact off-diagonal and phase congruence

In the square, for two surviving representations `mn=2eh+1`, `m'n=2eh'+1`, use the unchanged determinant change of variables (6.16):

```
m'-m=2ek,  h'-h=kn,  z=m'h,  z+k=mh'.
```

Here `0<|k|<<D L^{K0+Cs}`, and `z~xD L^{O(1)}` (dyad constants and L powers are as in the original cutoffs). Since both mn+2 and m'n+2 are divisible by d, and n and e are units mod d, necessarily `d|k`. Write `k=dr`, `0<|r|<<L^{K0+Cs}`. The exact reconstruction (6.18) is valid with the same integrality argument: m,m' are coprime to d because of the positive mask, and are coprime to r because they are W-rough. Conversely impose these unit conditions, the mod-2k comparison and the reconstructed d-mask; the original two rows are recovered uniquely. Since d is coprime to 6, `2eh=-3 (mod d)` also makes h,h' and z units modulo d.

The remaining extra mask is

```
(m'-m)z+3km' = 0 (mod kd).                              (C)
```

Indeed the integer left side is `km'(2eh+3)`; m' is a unit modulo kd, so (C) is equivalent to `d|2eh+3`. Negative k is interpreted with positive congruence modulus. Combining (C) with `m'=m (mod 2k)`, write `y(z)=0 (mod 2)`, `y(z)=-3/z (mod d)`. The two conditions are exactly the one unit-class ratio law

```
m'/m = R_{k,d}(z) := 1+k y(z) (mod 2|k|d).              (D)
```

Here multiplication by k makes the value well-defined for y modulo 2d, and all relevant m are units. It is a unit residue since it equals 1 modulo k and is odd; d divides k. Orthogonality imposes (D) via

```
1/phi(2|k|d) sum_{chi mod 2|k|d}
           chi(m') overline(chi(m)) overline(chi(R_{k,d}(z))).        (E)
```

Unlike (6.19), the last factor depends on z modulo d and is generally an inverse-residue phase. More intrinsically the restriction of a character to the subgroup `1+2k Z (mod 2|k|d)` is an additive character on Z/dZ, since d|k. This is a conductor of order d^2 times a log power, not merely |r|. Omitting (C) or (E) would no longer be the same two-sided mask.

The derivatives of the pulled-back size cutoffs (6.20) remain fixed log powers, because the formerly dangerous coefficients `U/(|k|E)` and `Z/(|k|UV)` are now `L^{O(1)}/|r|`. Thus fixed-dimensional Fourier separation still has fixed log-power integral cost for all d in the dyad. Even the absolute post-Cauchy Fourier tails can be bounded without a power-level loss **before thinning the congruence**. The latter qualification matters. On the enlarged size box of the separated endpoints use the exact (C),(D) constraints, reconstruct signed integers e,n and put v=mn. We have e,n nonzero, h,h'>0, h,h'~VD times log powers, `1<|v|<=x L^C`. There is no v=-2 row, since m is large. For fixed e,n,d,m,h, the possible m' satisfy the two congruences of the second original row modulo 2|e| and d. These moduli are coprime, their coefficient n is a unit, and so the number is at most

```
O(1+U/(|e|D)) <= L^C(1+x/|v|).
```

The latter uses v=2eh+1 and h<=VD L^C, and remains true for small |e| or negative e. The value k is then determined, so there is no separate multiplicity in r. Symmetrize the two divisor bounds on h,h' by `ab<=(a^2+b^2)/2`; the corresponding absolute sum over all off-diagonal factorizations is bounded by

```
L^C sum_{1<|v|<=x L^C, v!=-2}
 tau(|v|) tau(|v-1|)^3 tau(|v+2|) (1+x/|v|) << x L^{C'}.
```

Indeed e divides (v-1)/2, d divides v+2, n divides v, and tau(h)^2<=tau(|v-1|)^2. Dyadic fixed-moment Holder, including the harmonic weight 1/|v|, proves the final estimate. This bound permits arbitrary Fourier-tail savings **with all the exact congruences present**, since the cutoffs' approximation error is uniform on the endpoint box. Only the retained integrals subsequently incur the character representation (E).

This yields a sharply specified unproved residual: obtain `sum_{d~D} |N_off,d|<<x L^{-A}` for every fixed A (or control the signed sum needed in (A)) after the exact congruences (C),(D) and the original discrepancy-bearing alpha, with D up to a fixed small power. Everything through the aggregate diagonal and bounded Fourier separation is already available.

## 3. Why the plain shared-dilation lift is not yet enough, and a correction

In P(4.17)–(4.19), the physical lift writes n=D_R w, n'=D_R w', and w'=w+kD_C, with D_R the shared mark product and D_C the free product. The extra z-dependent phase in (E) would become `b(n/D_R mod d)`, which depends on the *shared mark list*. Simply inserting it in the mark-independent endpoint of the printed Corollary of S is not allowed. Fixing w mod d does not cure this: the physical position condition becomes `n=a D_R (mod d)`, again depending on the shared product. For d=x^{constant}, D_R=x^{o(1)} is much smaller than d; one may not assert that its residues are uniformly spread over d.

Nor can one simply set the number ell of unshared final marks to zero. Both P §4.1 and the actual residual-ideal proof S `03-ideal-kernels.tex` lines 495–540 use ell>=1: the surviving Hoeffding fraction is `(j)_m(M-j)_ell/(M)_{m+ell}`, bounded by a quantity tending to zero in m using positive ell. In fact the specified comparison family at ell=0 has operator norm >=1 at Theta=zeta=0. In each group use the product of mean-zero unit-norm label functions in all M=J coordinates as a test (symmetric within that group); take the tensor over big groups, and use it at both endpoints. The raw operator is identity, since every label is shared. Every comparison frees a nonempty set A of first-block probes, whose source label is absent from both multiplier and target test; integration projects a mean-zero factor to zero. Thus every comparison pairing vanishes, while the raw pairing equals one. This obstruction is to this precise comparison family, not all graph methods. Adding an ordinary subpower prime slot in h (which is possible by choosing its band different from the designated long-prime band) could replace the major-arc small-prime factor, but would not remove this failure of the ideal norm.

There is instead a phase-lift modification preserving ell>=1. On the unit group mod d expand b(w) into its multiplicative Fourier series. For a component eta(w), let omega be a unit-valued completely multiplicative extension of `overline(eta)` from primes not dividing d (arbitrary unit values at primes dividing d). Place eta(n) at the physical first endpoint, and multiply the row multiplier by omega(D_graph), in addition to its old phase, where `D_graph=D_R D_C` (not the dyadic conductor D). On the raw pattern DC=1 and this gives the exact factor eta(w). The first endpoint remains mark-independent. In each comparison change its two kernels to

```
K'_A(D_A,X_A)=K_A(D_A,X_A) omega(X_A)/omega(D_A),
K'_B(D_B,X_B)=K_B(D_B,X_B) omega(X_B)/omega(D_B).
```

Then `omega(D_A D_B) K'_A K'_B = omega(X_A X_B) K_A K_B` and, in the raw term after conditioning on shared labels, the same factors omega(X_A), omega(X_B) go into the two independent tuple tests. Thus the comparison-kernel approximation with arbitrary tuple tests is unchanged, each factor has norm one, and the Hoeffding mean-zero annihilation still holds (the forbidden unshared source A and target B labels are absent). The sup bounds and symmetrizations are also unchanged. This directly extends the residual ideal contraction in S to the new multiplicative phase, without appealing to cancellation of values of eta itself. After stripping D_R, the new factors remaining in comparisons are on big unshared mark products, which is compatible with the original separation (small-group final marks remain untwisted).

The physical transference proof is compatible with this extra phase. In S `02-transference.tex` the oriented edge multiplier at lines 483–486 is `K_nu D^{i zeta}` (or its conjugate); the new factor is again unit-valued and respects reversal. In the clean-norm proof lines 975–984 the small shared product contributes a scalar of modulus one and the variable big product contributes the corresponding ideal multiplier; inserting a completely multiplicative unit phase does exactly the same. All absolute row/column, rare-transfer, residue replacement, and distinct-birth bounds use only the absolute multipliers and the small-omission counts. No derivative, conductor bound or distribution of eta is required for those steps. This licenses the corrected phase *in the residual physical/ideal pairing*, not the final correlation bound.

There is an analogous repair of the purely physical large-shift issue. The uses of the original polylog k limit in S are, in particular, the invertibility of k at every group prime (lines 376–380 and 867–868), and the small maximum displacement in the endpoint-pairing localization (lines 1286 onward). Remove the finitely many group primes dividing k; in our application k=dr and r is polylogarithmic, so these primes all divide d. Their total removed harmonic measure is `O(L exp(-L^{1/10}))`. Both actual endpoints w,w' are units mod d, so their group weights are unchanged apart from the known deterministic normalizer factor `prod_g V'_g/V_g` to the appropriate mark powers. It can be restored exactly. For the ideal estimate on the thinned groups, compress the old ideal operator to the remaining label states and replace the old label measures by the conditioned ones. Across O(J|groups|) coordinates the density changes by a uniform `1+O_J(L^C exp(-L^{1/10}))`; free draws falling into removed primes have probability of the same size. The old fixed-power absolute Schur bounds control these perturbations, hence the original arbitrary logarithmic ideal contraction is retained. This does not require a new PNT for arbitrary subsets of each interval.

Next work separately in position cosets modulo |k|. In a coset n=a+|k|t, the edge in the t index translates by plus or minus the graph product. Every group prime p is now coprime to k, so the active congruence at p is the affine class `t=-a/|k| (mod p)`. In the root CRT average over a long t interval, all fixed-path residue counts and compatibility conditions have the same proofs as S lines 223–285, merely with these translated classes. The memory expansions then use the same uniform independent root residues and the actual physical increments kD_graph; invertibility at group primes has already been restored. The endpoint localization works in the t index, whose maximum displacement is again the original subpower graph product. Here the position scale is `X~x D L^O(1)` and the coset interval has length `~X/|k|>=x^c`, so these CRT rounding bounds remain uniform. The sum of the per-coset residual pairing norm bounds is controlled by Cauchy across cosets, using the squared norms of the full original physical endpoints. If one uses the baseline moment in the final Holder inequality, sum the moments over cosets rather than bounding the two endpoint norms separately by generic norms in every coset. These modifications address the specific physical shift-size and shared-mark objections; they give the original *generic endpoint-norm scale* of residual estimate (with log saving), not a new relative congruence estimate.

## 4. The still missing relative estimate (also under ERH)

The corrected phase lift and coset rescaling do not settle the quantitative residual of Section 2. The endpoint harmonic correlation after off-diagonal normalization is now at scale `Z~xD L^O(1)`. S's endpoint pairing bound using (4.15) at this scale is generic `O(Z L^{-A})`, with unrestricted endpoint divisor-moment norms. Summing over D conductors even before the z-phase Fourier expansion would give `O(x D^2 L^{-A+O(1)})`. There is no cancellation of this polynomial loss by choosing a larger *fixed* A. The extra congruence (C) has a natural unit-class density of order 1/d^2 across the two m residues; it must be reflected in an estimate of the actual masked pairing, not just in the count of congruences. A bound of order `Z d^{-2} L^{-A}` per d (with all log factors and r dyads paid) would have the right aggregate scale. The old raw bound uses no such density. Expanding in characters with total normalized coefficient mass one is insufficient to buy that density; a further multiplicative expansion of b(z mod d) may instead cost up to a square-root conductor. Partitioning into m residue classes and summing their generic endpoint Cauchy norms also does not automatically gain the reciprocal number of classes -- both diagonal norm totals must still be paid. This is the precise remaining normalization problem.

Even if one grants the external Dirichlet GRH uniform long-prime-polynomial estimates for all nonprincipal twists of conductor <=x^{O(theta)} and Mellin times <=x^{O(1)}, these address the comparison major-arc estimates **after** the physical-to-ideal reduction, not the generic residual's missing factor d^{-2}. In addition, the low-time discrepancy of alpha under non-polylog twists is not the hypothesis of the original Theorem 6.1. One may re-design a proxy with positive-power roughness and study its GRH character discrepancies, but that would be a different proxy theorem and has not been used here. Thus no positive-power second-neighbor roughness follows from this reduction alone. The unconditional log-power roughness theorem in the preceding note is separate and complete subject to its explicitly listed external inputs.
