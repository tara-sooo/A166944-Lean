# R28: direct balanced-composite removal with a fixed-power second roughness mask

This applies to exactly the original nonnegative parity-selecting weight `a_x(u)=A(u)Psi(u/x)` of OpenAI, *Prime Predecessors with an Even Number of Prime Factors* (September 17, 2026), §5, with `X_A=sum a_x(u)`, `L=log x`, `N1=2u+1`, `N2=2u+3`. Use only that paper's Lemmas 5.2, 8.1, 8.3 and the elementary box sieve calculation in 8.4. This is a genuine reduction of the residual R27 fixed-power masked problem: balanced semiprimes require **no** masked Type II theorem. No positive-power twin lower bound is claimed.

## Proposition

Fix sufficiently small `rho>0` depending only on the original weight geometry. There is a constant C, independent of kappa and b, such that for fixed `0<b<=rho` and `0<kappa<1/50` the actual weight of composite N1 having least prime factor greater than `x^{1/2-kappa}` and whose second neighbor is `y=x^b` rough satisfies

```
sum_{N1 composite, P^-(N1)>x^{1/2-kappa}, P^-(N2)>y} a_x(u)
 <= C (kappa+1/L) (X_A/L) K_2(y) + o(X_A K_2(y)/L),                (1)

K_2(y)=prod_{5<=ell<=y, ell prime}(1-1/(ell-2)) ~ c/log y, c>0.
```

The little-oh is taken with the parameters fixed; the constant in front of kappa is uniform for b<=rho. Thus the balanced error has exactly the scale needed in a hypothetical fixed-power second-neighbor version of the original prime extraction, and can be made an arbitrarily small fraction of a fixed positive main coefficient of `X_A K_2(y)/L` by choosing kappa. This holds regardless of how the remaining unbalanced subtraction is obtained.

More generally, for any fixed `gamma0 in (0,1/2)` choose small fixed micro-band cutoff theta and then rho<gamma0 as below, depending on gamma0. In the region `m,n>=x^{gamma0}, mn~x`, any union of least-factor semiprime log-exponent windows with total length w and at most J intervals has the upper bound

```
C_{gamma0} (w+J/L) (X_A/L) K_2(y)+o(X_A K_2(y)/L),                (2)
```

uniform in endpoints and b<=rho. This is an actual prime-pair box estimate; it does not claim a matching main-term constant over a full long unbalanced range.

## Direct proof (no proxy replacement at all)

Use the same micro/macro splitting and random assignment majorant from original 8.3. Let theta be the fixed gap exponent chosen in (8.12), with `D1<=x^{1/20}`, `sum_a lambda_a/D1 << H_Q`, `sum_a lambda_a << x^{1/20}H_Q`. Choose `0<rho<=theta/2`; in particular rho is much smaller than 1/2−2/50. Every balanced composite here has exactly two prime factors counted with multiplicity, both in the original interval `B_kappa=[x^{1/2-2kappa},x^{1/2+2kappa}]`, once x is sufficiently large. Ordered prime pairs cover this sector at least once including the repeated-prime case. In each dyadic box `m~M1,n~M2` that can contribute and with `M1 M2~x`, the genuine prime factors are greater than `x^rho`. Thus we may upper bound them by the elementary predicate `P^-(m),P^-(n)>R`, where `R=x^rho`. There is no need for the prime-factor proxies (8.5) or Theorem 6.1 in this step.

For a fixed assignment and fixed mask as in (8.14), use `mn=1 mod D1` and bound Psi by its supremum. At each odd prime ell<=x^theta not dividing D1 declare the following bad pair-residue conditions:

1. `mn=0 mod ell` if ell<=R (either factor has this divisor);
2. `mn=1 mod ell` if ell is banned by the assignment mask;
3. `mn=-2 mod ell` if ell<=y (the second neighbor fails the extra roughness).

For ell>=5 the three product values 0,1,-2 are distinct, and respectively occupy `2ell-1`, `ell-1`, `ell-1` residue pairs modulo ell. At ell=3 the last condition is redundant: -2=1, and 3 is always banned (it is never a group prime or a divisor of D1). The prime 2 is ignored in the upper estimate as in (8.4), which is harmless on the original odd forms. Thus the maximum local bad density is at most 7/9, and each is at most 4/ell. The density hypotheses of the block upper sieve (8.1) hold uniformly in all masks and in b<=rho. At ell|D1 there is already `mn=1`, and N2=mn+2 is then congruent to 3, nonzero since every ell|D1 is >=L^20. Such primes contribute only the usual bounded correction.

As in (8.17), the base lattice has `phi(D1)` residue pairs mod D1, also when D1 is not squarefree. For a squarefree sieve modulus q built from the primes outside D1, the bad product condition uses `nu(q)` pairs modulo q, where `nu(ell)<=4ell`, and the CRT counting remainder is bounded by

```
O(tau(q)^2 (M1+M2+D1 q)).                           (3)
```

This follows by multiplying the usual `M1M2/(D1 q)^2+O(1+(M1+M2)/(D1q))` per class by phi(D1)nu(q). At h=2 the level is `D_s=(x^theta)^10<=x^{1/20}`. Summed over q and assignments, the remainder is bounded exactly by (8.20), with a possibly larger fixed divisor-moment exponent:

```
<< L^C H_Q [ x^{1/20}(M1+M2)D_s + x^{1/10} D_s^2 ].               (4)
```

For the balanced boxes `Mi<<x^.54` this is power-small, hence in particular `o(X_A L^-2 K_2(y))`, uniformly for y<=R (since `K_2(y)>>1/L` in this range). This remains true after O(L) boxes. All of these errors are lattice remainders, not distribution assumptions on prime pairs.

For the main product, consider first the original two conditions 1,2 without condition 3, with the original W simply replaced by R. Their product admits exactly the computation (8.18): it is at most a constant times

```
V(R)^2 V(x^theta)
 prod_{ell|D1}(1-1/ell)^(-3)
 prod_{ell in P, ell not dividing D1, ell allowed}(1-1/ell)^(-1).
```

At ell<=y outside D1, ell>=5, both factors are already required nonzero. If ell is banned, the remaining pair count is `(ell-1)(ell-2)`, and adjoining condition 3 multiplies the local survival by `1-1/(ell-2)`. If ell is allowed, the remaining count is `(ell-1)^2`, and the multiplier is `1-1/(ell-1)`. The latter exceeds the former by only a factor `1+O(ell^-2)`. Over the allowed primes the quotient product is bounded by an absolute constant. The absent primes in D1 change K2 by at most `prod_{ell|D1}(1-1/(ell-2))^-1=O(1)`, using the same estimate for their harmonic sum as (8.18). Thus condition 3 contributes an additional uniform factor `O(K_2(y))` to the main upper bound. There is no polynomial expansion with signs to transfer across a Type II estimate here.

The random-mask expectation of the allowed-group correction is again at most H_P by the independent Euler computation following (8.18). Sum the base factor `M1M2 phi(D1)/D1^2 <= O(x)/D1` over assignments with `sum lambda_a/D1 << H_Q`. The main bound is consequently

```
<< x H_Q H_P V(R)^2 V(x^theta) K_2(y)
<< X_A V(R)^2 K_2(y) <<_{rho} X_A K_2(y)/L^2.          (5)
```

Here (8.1) identifies `X_A asy x H_Q H_P/L`, and theta,rho are fixed. Combining (4),(5) gives the direct box bound with a uniform constant in b and kappa. There are `O(kappa L+1)` relevant first-factor dyads (and O(1) second-factor dyads per first) in B_kappa. This proves (1). Notice the absolute scale is `X_A/(b L^2)` times kappa, not `X_A/L` as in a box count which omits the second mask.

For (2), use the same proof but choose the micro-band gap sufficiently far down that the upper exponent for D1 and 10theta are both less than `gamma0/4`. This is possible since their upper exponents in (8.12),(8.13) tend to zero as the fixed j' increases (the group marks remain subpower). In place of 1/20 in (4), use the resulting small positive exponent for D1. Now `M1+M2<=O(x^{1-gamma0})`, so (4) is still power-small. Take rho<gamma0 and rho<=theta/2. Each first-factor log-exponent window of length w_j is met by O(w_j L+1) dyads; its paired factor is automatically at a complementary size, with O(1) second dyads per first. Sum (5). Constants depend on gamma0 through the fixed assignment cutoff and rho, which is legitimate here; treating them as tending to a finite absolute value when gamma0 tends to zero would not be justified.

## What remains

The initial joint presieve of N1 and N2 also needs only the already-audited weighted unit-class distribution of R27 when both cutoffs are sufficiently small powers: the local product is `V1(z)K2(y)` and the combined block polynomial support can be kept below x^vartheta<sqrt x. Consequently in an attempted fixed-power counterpart of the full prime extraction, the unresolved step is specifically the **unbalanced composite sector**, with least factor `n in (x^{b1},x^{1/2-kappa}]` and complementary factor m rough beyond n. The original subtraction (8.8) needs a near-exact Buchstab coefficient, not merely a large constant upper bound. The direct pair box upper above has the right scale and removes every sufficiently narrow semiprime window, including the balanced sector, but its constant is not that near-exact unbalanced coefficient. It does not prove the remaining relative masked Type II or a replacement for it. This distinction is what permits a genuine deletion of the balanced proxy step without conflating a direct upper sieve with a two-prime positive lower bound.
