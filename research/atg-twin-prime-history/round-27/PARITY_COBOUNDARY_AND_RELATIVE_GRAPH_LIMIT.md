# Exact second-mask coboundary and a sharp generic graph-scale obstruction

This supplements `PARITY_POWER_MASK_ADAPTIVE_REDUCTION.md`, not its already-proved log-roughness result. The pure arithmetic determinant is that of OpenAI, *Prime Predecessors with an Even Number of Prime Factors* (September 17, 2026), §6. The physical/ideal graph inputs are the companion *Weighted dilation graphs, smooth shifted primes and totient fibers* (September 24, 2026), especially the actual source `build/sections/02-transference.tex` and `03-ideal-kernels.tex` under https://github.com/openai/math/tree/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026 . The second part is a counterexample to **generic** relatively normalized graph pairing bounds, not a counterexample to the required correlation of actual arithmetic cores.

## 1. Exact coboundary removes the inverse-residue phase

Use the earlier adaptive reduction: squarefree d coprime to 6, off-diagonal k=dr, Q=2|k|d, z=m'h, z+k=mh', with m,m' units modulo Q and z,z+k units modulo d. Write Q=Q_d Q', where Q_d is the product of all prime powers of Q supported on primes dividing d. These two factors are coprime. The exact second mask was

```
m'/m=R_{k,d}(z)=1+k y(z) (mod Q),
y(z)=0 (mod 2),    y(z)=-3/z (mod d).
```

Define a function modulo Q on d-units by CRT:

```
Phi(z)=z^{-3} (mod Q_d),     Phi(z)=1 (mod Q').
```

Then the exact identity is

```
R_{k,d}(z)=Phi(z+k)/Phi(z) (mod Q).                       (1)
```

Indeed for every p|d, the exponent v_p(Q_d)=v_p(k)+1 (d squarefree), and v_p(k)>=1. Thus Q_d divides k^2. In the unit group modulo Q_d the inverse binomial expansion truncates after its linear term:

```
Phi(z+k)/Phi(z)=(1+k/z)^{-3}=1-3k/z (mod Q_d).
```

The prescribed y gives exactly the same value because k*(y+3/z) is zero modulo Q_d. In the complementary modulus Q' (which divides 2|k|), R is 1 since y is even. The right side of (1) is also 1 there. This proves (1), for either sign of k. It uses the original squarefree sieve conductors, not a prime factor discovery operation.

For each character chi modulo Q, let chi_d denote its CRT component modulo Q_d. The additional mask factor in the normalized character expansion is now

```
chi(m') overline(chi(m)) overline(chi(R_{k,d}(z)))
 = chi(m') overline(chi(m)) chi_d(z)^{-3} chi_d(z+k)^3.     (2)
```

Thus the two positional twists are opposite completely multiplicative characters on the d-unit endpoints. Under shared dilation z=D_R w, z+k=D_R w' in the physical lift, with D_R coprime to d (remove those group prime values), their factors at D_R cancel **exactly**. This is stronger and simpler than the separate multiplicative Fourier expansion and row-phase correction in the preceding note. There is no extra character expansion of the inverse phase and no square-root conductor cost from it. The unit restrictions remain necessary. The older `K'_A,K'_B` correction need not be used for this actual mask.

It is equivalently a common-label equality

```
m' Phi(z)=m Phi(z+k) (mod Q),
```

whose normalized character expansion has absolute coefficient mass one. This exact separation does not itself guarantee a relative saving in the graph pairing after the sum over d. It is the latter issue that the following counterexample addresses.

## 2. Statement of the generic limitation

Fix a small constant theta>0 and for each large x choose a prime `d` in `[x^theta,2x^theta]`, by the ordinary prime number theorem; take k=d. (Only one sequence of squarefree conductors is needed for the counterexample.) All fixed graph prime groups are as in the original paper: their primes lie between exp(L^a) and exp(L^b), or exp(L^c) and exp(L^e), for fixed `0<a<b<c<e<0.47`, and there are s=O(H) groups with reciprocal masses V_g uniformly bounded above and below. In particular d is larger than every group prime for all sufficiently large x. Let J,ell>=1 be arbitrary fixed valid choices in the original ideal/residual graph, and M=J+ell. Consider the residual physical operator, with its raw pattern and all signed comparison patterns of the stated family. At the D_graph Mellin frequency zero we construct nonnegative endpoint vectors f,g on positions of scale `Z~x d` satisfying:

- f is independent of the chosen mark list at each integer position, g has the permitted (indeed symmetric) mark dependence;
- they are supported in the single unit coset `n=1 (mod d)` and in the required large physical interval;
- `sup |f|<=1`, and their squared norms are at most a fixed constant times `Z/d` (hence satisfy the usual fixed-log-power norm conditions, also in the rescaled coset);
- their residual pairing has size at least `(Z/d) x^{-o(1)}=x^{1-o(1)}`.

It follows that a universal replacement of the generic graph pairing by a bound `O(Z d^{-2} L^C)` (even allowing *any* fixed positive C, not just the desired negative log power) is false for the class of endpoints of its printed physical theorem. The same example applies to a generic common-label extension of the operator, by putting f and g in one shared color coordinate. There is no conflict with the original logarithmic bound, either at scale Z or at the rescaled length Z/d.

## 3. Construction on real positions and genuine mark states

For each group select J distinct shared primes, ell further distinct source primes, and ell further distinct target primes, all `J+2ell` distinct within that group. There are enough primes since each group's harmonic mass is bounded below and its primes tend uniformly to infinity. Different groups are disjoint by definition. Let D_g be the product of all chosen shared primes, and let Q_act be the product of all these chosen shared and unshared primes. Both are `exp(O(H L^e))=x^{o(1)}`. Let H_g be a fixed upper bound on **every** displacement in the coset index for any raw or comparison pattern: indeed the graph product always has J prime labels per group, including auxiliary labels, and hence we can use `H_g=ceil(exp(J s L^e))=x^{o(1)}`. Orient the graph forward.

In the coset write `n=1+d t`. Require every chosen source prime to divide n, and every chosen target prime to divide `n'=n+d D_g`. For a shared prime p, p divides D_g, so these two congruences agree. For every other chosen prime there is just one prescribed residue of t modulo p. Since d is coprime to them all, CRT gives exactly one root progression in t modulo Q_act. At every such root the designated source and target mark lists are genuine physical states. Extra group prime factors of n or n' are allowed.

Choose root t values in a middle fixed-proportion subinterval of the position dyad (length `asymp Z/d`), in that progression, with spacing

```
S=Q_act * ceil((4 H_g + exp(H^3))/Q_act).
```

Use integer ceilings if necessary; `S=x^{o(1)}` and `S>=4H_g, exp(H^3)`. Such roots number `N >> (Z/d)/S = x^{1-o(1)}`, and also `N << (Z/d) exp(-H^3)+1`. Their targets n'=n+dD_g are inside the same fixed enlargement of the position interval. No source root can reach another root's designated target by **any** graph edge, even after allowing both orientations: the difference in coset indices would exceed H_g. At each root define f to be 1 on every physical mark state, and f=0 elsewhere. At each designated target define g to be 1 on the chosen target lists including all their within-group permutations, and g=0 on all other states and positions. These are explicit nonnegative vectors, with f mark-independent and g symmetric in mark lists.

For the norm check, the measure of a single ordered physical state is `prod_g V_g^{-M}=exp(O(H))`, with absolute upper/lower log powers since J,ell are fixed. On n~Z (a fixed power of x), the number of prime factors is O(L), hence the number of possible ordered lists at any n is at most `prod_g (O(L))^M = exp(O(H^2))`. Consequently

```
||f||^2 <= N exp(O(H^2)) << Z/d.
```

For g the corresponding list count is only `(M!)^s=exp(O(H))`, and the same norm bound follows. This uses the spacing exp(H^3), in particular it does not treat a generic mark fiber as having bounded cardinality. The single coset n=1 mod d is a d-unit coset; if one used a general d with group primes dividing k, one would first thin them as in the preceding note. Here thinning is unnecessary.

## 4. The raw pairing cannot be canceled by any of these comparisons

For each selected root include the raw transition from its fixed source list to its fixed target list, retaining exactly the chosen J shared labels in each group. Its shift is dD_g and its coefficient at Mellin frequency zero is positive. At least one pair of source/target permutations realizes this transition; accounting for the normalized symmetrizations costs at worst `(M!)^{-2s}=exp(-O(H))`. The product of physical state measures and the unshared target normalizations is bounded below by a log power, since V_g lies between fixed positive bounds. Finally, the damping factors are positive and at least

```
q_0^{O(L^{1-a})}=exp(-o(L)),
```

since every group prime is >=exp(L^a), and n,n' are at scale a fixed power of x. More explicitly `omega_P(n)+omega_P(n')=O(L/L^a)`, while the constant fixed M subtraction in each group cannot decrease this lower bound. Thus this one raw contribution at each root is at least `exp(-o(L))`. This estimate is independent of possible other group-prime divisors of the positions.

A comparison cannot move that root to its selected target state. If it reached the same position, its graph product would have to be D_g exactly. Every non-raw comparison has a nonempty free probe set, and chooses an auxiliary free prime label **forbidden from both endpoint mark lists** (the definition of the physical transition in S §3). Yet every prime factor of D_g belongs to the chosen target list. By unique factorization, the proposed free label must be one of these same factors, contradicting the ban. This argument applies to every source state, not merely the designated one, since g always uses exactly the chosen target list (possibly permuted). Comparisons to another chosen target are impossible by the spacing. Therefore the entire pairing between f and the comparison part is exactly zero, regardless of the signed comparison coefficients. The raw contributions have the same positive sign. We obtain

```
< f, A_residual g > >= N exp(-o(L)) >= (Z/d) x^{-o(1)}.    (3)
```

For fixed theta, (3) exceeds `Z/d^2 * L^C` by a factor at least `x^{theta-o(1)}` for every fixed C. Even choosing arbitrarily small fixed theta does not change this conclusion. Equipping the abstract generic endpoint space with a common-label coordinate and supporting both vectors on the same single label retains every raw pair and gives the same obstruction. Thus (1),(2) in this note -- although they solve the arithmetic phase separation exactly -- cannot imply the required relative bound from an extension that still holds for all such generic physical vectors.

## 5. Boundary of the counterexample

The functions above have not been realized by the arithmetic cores `sum_{mpr=z*} alpha_m chi(m) ... c_r`, with the actual m-divisor and two-neighbor history, and no assertion of a counterexample to the desired prime/rough proxy replacement is made. The distinction matters: on the exact arithmetic cores, an individual graph shift kD_graph does have a natural CRT sparsity of the correct order. Indeed if both m,m' divide their respective endpoints (and are W-rough and units modulo d), then `gcd(m,m')=1`: a common prime would divide kD_graph, which has only d-prime factors, polylogarithmic prime factors, and group primes below W. The mask ratio requires `m'=m (mod 2k)` and, writing y=(m'/m-1)/k modulo d, requires the unit class `z=-3D_graph/y (mod d)` when y is a unit. Conditions `z=0 (mod m')`, `z+kD_graph=0 (mod m)` plus this d-class prescribe exactly one residue modulo `m m' d`. Summing the available pair classes gives the natural unweighted main scale `Z/(|k|d)`; a direct CRT rounding bound is `O(U^2/|k|+U)` before more detailed application of the factor ranges. (If y is nonunit the proposed mask has no such row.) This is a legitimate place to seek relative cancellation, using the actual factor structure. In particular its scale does not buy the missing logarithmic factor by increasing the allocation parameter K: the lifted z scale is `Z~xD L^{K+O(1)}` (and a further subpower group product only enters the comparison lifting normalization), while `|k|=d|r|`. Summing the displayed main scale over d~D and `1<=|r|<=L^{K+Cs}` costs `O(x L^{K+O(1)} sum_r 1/|r|)`, hence `x L^{K+O(1)}`. Multiplication by the outside Cauchy prefactor `x L^{-K+O(1)}` in the adaptive reduction cancels this K gain, leaving `x^2 L^{O(1)}` rather than an arbitrarily small log power. This remains true even if all rounding terms were negligible. It supplies a density count, not the required arbitrary log saving. Moreover fixing the actual m,m' while requiring the original endpoint classes to survive a change of a graph product would require that change be divisible by m or m', which are larger than the subpower product. One cannot simply condition the old free comparisons on those unchanged endpoint divisibility constraints and assume their averaging survives.

The quantitative missing input therefore remains a **relative masked correlation on the actual arithmetic cores**, not a mere refinement of the generic graph norm, character conductors or inverse phase. No fixed-power second-neighbor supply or twin-prime theorem follows from this supplement.
