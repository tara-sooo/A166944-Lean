# R46: exact prime-root alignment in the raw and dilated determinant masks

The previous one-prime signed cylinder gives three possible conditional local means. On the actual determinant parametrization they can be distinguished explicitly. In particular the raw +3 neighbor and the nonraw comparison dilation do not have the same prime-conditioned local law. This is an exact calculation with the moving determinant data, with an optional GRH free-cylinder consequence; it is not a signed Type II estimate for the fully weighted carrier.

## 1. Actual reconstruction

Use R27--R37's notation, with k nonzero, d squarefree, d|k, gcd(k/d,d)=1, and a factor s|d supported on primes >=5. Take m,m' units modulo 2k d with m'-m=2 e k, where e is an integer unit at d. Fix a positive comparison product C=D_C coprime to d (raw C=1). On a compatible integer cylinder require

```
z=m'h, z+kC=mh',   h,h' positive integers.
```

The resulting identity is

```
m(h'-h)=2ek h+kC.
```

Since m is a unit modulo k, n=(h'-h)/k is an integer. Consequently

```
mn=2eh+C,     m'n=2eh'+C.                                (1)
```

For C=1 this is exactly the two genuine original rows. For general C this is the corresponding affine reconstruction of the dilated determinant, not a claim it belongs to the original Cauchy square. The two ordinary shift-two neighbor forms on the reconstructed rows are

```
P_C(z)=mn+2=2e z/m'+C+2,
Q_C(z)=m'n+2=2e h'+C+2.                                  (2)
```

On the raw cylinder P_1=N2 is the actual desired second prime. We do not silently replace the nonraw reconstruction by the raw one.

For ell|s choose y_0 modulo ell by m'/m=1+k y_0 modulo ell^2. It equals 2e/m modulo ell and is a unit. Since ell|k and m'==m modulo ell, the R37 primitive local mask is

```
F_ell(z)=1_(z!=0) (1_(z=a_ell)-1/ell),
a_ell=-3C/y_0 mod ell.
```

The full (primitive plus induced) local mask before the primitive projection is
```
I_ell(z)=1_(z=a_ell).
```
Its good root is exactly the affine congruence 2eh+3C=0 modulo ell. By (2), the prime forbidden root b_ell of P_C is 2eh+C+2=0 modulo ell. The same root is forbidden by Q_C, because h'==h modulo ell. Thus:

- a_ell=b_ell iff C==1 modulo ell;
- b_ell=0 iff C==-2 modulo ell;
- otherwise b_ell is neither the zero nor the good root.

The unit hypotheses ensure that every congruence stated here is truly in one affine coordinate, with nonzero slope. In particular there is no independent choice of the prime root: the physical reconstruction fixes it.

## 2. Conditional exact local laws

For one genuine prime P_C at height exceeding every ell under consideration, use the unit residue space excluding b_ell. Its full local mask mean is

```
E_prime I_ell = 0 if ell|(C-1),  1/(ell-1) otherwise.        (3)
```

The primitive conditional mean is

```
E_prime F_ell =
  (2-ell)/(ell(ell-1))        if ell|(C-1),
  1/(ell(ell-1))              if ell|(C+2),
  2/(ell(ell-1))              otherwise.                    (4)
```

Indeed removing one residue changes the sum 1/ell of F_ell by minus its removed value; divide the remaining sum by ell-1. The two exceptional cases cannot overlap for ell>=5. These are exact finite-field identities.

The induced local part is T_ell=1_(z!=0)/ell. If ell|(C-1), the good root has been forbidden; on every allowed residue F_ell=-T_ell. The full local mask vanishes pointwise there. In particular **for every raw true N2-prime row the full d>1 divisor mask is zero**, as it must be. Keeping only the primitive block instead gives a nonzero term of constant sign per prime, rather than its unconditioned cancellation.

Let s_1=gcd(s,C-1), s_2=gcd(s,C+2), s_0=s/(s_1 s_2), using gcd(s,0)=s. The joint primitive signed mean on the product of conditional unit spaces equals

```
(-1)^omega(s_1) / (s phi(s))
       * prod_(ell|s_1)(ell-2) * 2^omega(s_0).              (5)
```

The full joint mask mean is zero if s_1>1, and 1/phi(s) otherwise.

For the raw C=1, (5) has absolute size comparable to 1/s when the prime factors of s have tiny reciprocal sum. For a nonraw C>=2 with every ell|s greater than C+2, it is positive and equals 2^omega(s)/(s phi(s)), i.e. roughly s^-2 rather than s^-1. This latter scenario applies to the **specified** subfamily of comparison products C=x^o(1) against fragments all of whose prime factors exceed a fixed power x^delta (for large x); no assertion about every squarefree fragment is made. In that subfamily the full joint mask is positive on the nonraw prime-conditioned residue spaces and identically zero on the raw one.

## 3. Free prime cylinder and pure-sign extension

Suppose the real compatible base progression for z has modulus coprime to s, and P_C on its free integer parameter is a reduced affine prime form of height Y. Its progression length is N>=sqrt(Y) x^eta with fixed power margin. This includes only configurations where the reconstruction in Section 1 is integral and the affine prime is genuinely free; many original weighted factor configurations need not satisfy that requirement.

Then the R46 one-prime signed primitive polylog-window calculation applies with the exact local product (5). Fixing s and C and other base pins, one can append exact rare group counts and fixed polylog rough masks with the stated disjointness and exponent margins. This gives the relative signed main in that theorem with (5), not the unconditioned 1/s^2. The same proof computes the full mask (3) when nonzero. The raw full mask needs no asymptotic because it is pointwise zero. True two-prime conditioning is not established.

There is also a different, elementary extension of the local signed sieve in the raw case: after the prime condition the sign is constant, and the primitive absolute/signed ratio equals one. Thus **on this free prime interval** one may sieve additional fixed affine forms at a sufficiently small fixed-power cutoff x^b, with primes outside s and the base exceptional primes, by ordinary positive upper/lower Bonferroni block sieves. More precisely assume at most a fixed number R0 of forbidden roots per prime, positive survival, and choose b and fixed depth so that the divisor support is <=x^beta with beta+xi<eta if s<=x^xi. Handle exact group-count masks at disjoint polylog primes using the growing-depth cutoff of the other R46 note, its extra support exponent arbitrarily small once its relative error is fixed; the raw primitive weight is bounded and sign-constant and therefore the positive upper/lower error is measured at its actual conditional absolute mean. To see the progression remainder explicitly, the sum of the absolute primitive values over s allowed residues is <=1, while the mean has absolute value >=s^-1 prod_(ell|s)(1-1/(ell-1)). This product is x^-o(1). Summing the prime progression error across all sieve pins costs sqrt(Y) x^{beta+o(1)}; relative to the main it costs at most x^{beta+xi-eta+o(1)}. Given a fixed target relative accuracy, choose the block depth first and b sufficiently small afterwards. The positive block approximation then gives that accuracy on the same free interval (with a possible arbitrarily small further polylog-mask error). One must not multiply an extra uncontrolled absolute estimate for the rare group masks into it: evaluate their positive upper/lower expansions jointly with the independent prime blocks and choose the support budget jointly.

This constant-sign extension applies to the primitive component of the **raw** mask, where the full primitive-plus-induced mask is already zero on the prime support. It is not a recovery of the nonraw signed 1/s^2 cancellation at fixed-power roughness; in that nonraw case the factor s in the absolute/signed ratio reappears. It also does not conclude a true-prime count in the original many-slot weight.

## 4. Consequence for possible graph transfers

It is not legitimate to append the same true neighbor-prime condition to all graph comparisons and then import the unconditional primitive average. The raw and dilated affine reconstructions have different good-root/prime-root coincidences. On fragments with all ell greater than C+2, each nonraw C>=2 has no such coincidence despite the exact shared dilation arithmetic, whereas the raw comparison has it at every ell. The conditional primitive means can differ by a factor about s/2^omega(s), and the full masks are respectively zero and nonzero. This numerical issue persists in an exactly uniform local model. A comparison preserving true primes must therefore carry the full primitive/induced cancellation or redesign its comparison target; a single primitive signed mean uniform in the dilation cannot accomplish that.

This does not contradict the unconditioned operator results or prohibit a genuinely coupled weighted comparison. It does not establish a real positive twin-prime signal. It identifies the exact local interaction of +3 neighbor primality and the cubic determinant character, so that any future transfer through the full carrier must use the correct conditional law.
