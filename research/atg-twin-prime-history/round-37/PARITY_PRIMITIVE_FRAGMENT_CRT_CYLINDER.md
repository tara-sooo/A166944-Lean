# R36: an exact reciprocal-square primitive-character cancellation on a true integer cylinder

This gives a partial relative statement at the *actual determinant* level, complementing the independent prime-slot and endpoint-norm limitations of the earlier R36 notes. It uses the R27 exact coboundary, R31 high-only coprimality, and the actual factor variables, not a generic endpoint norm. Its cylinder fixes the factor m,m' and specified prime slots and group-label congruences but leaves the integer remaining cofactor parameter free. It does not assert the corresponding weighted result when the remaining cofactors must have the original #011 smooth-prime slot profiles. No fixed-power switched comparison or twin-prime infinitude is claimed.

## 1. Exact local primitive average and the necessary unit restriction

Use a squarefree high-only mask d=s t, `(s,t)=1`, and `k=d r_0`, where `gcd(d,r_0)=1` (as in the longer low cutoff of R31). Let the original or comparison determinant shift be `Delta=k D_C`, with fixed D_C a product of group primes coprime to d (D_C=1 in the raw term). Fix the old congruence

```
m'=m (mod 2|k|),     gcd(m m', d)=1.
```

Then on the d-component of the exact coboundary expansion the ratio can be written

```
m'/m = 1+k y0 (mod d^2),
```

with y0 well-defined mod d. For unit z modulo d, the relevant ratio after shifting is

```
v(z) = (m'/m) ((z+Delta)/z)^3 (mod d^2).
```

For each prime p|d, use p^2|k^2 and p|k to expand

```
v(z)=1+k(y0+3D_C/z) (mod p^2).                              (1)
```

Since v_p(k)=1, the visible local full mask `v(z)=1 mod p^2` is equivalent to `z y0=-3D_C (mod p)`. The original exact raw ratio condition cannot hold unless y0 is a unit modulo every p|d (all primes are >3, and D_C,z are units). Thus **one may impose gcd(y0,d)=1 before expanding the original full mask**, without changing its underlying masked rows. This is an extra exact arithmetic predicate on m,m', not an asserted independent restriction on their distribution. Inserting it leaves the *complete* original mask unchanged, but it changes the individual normalized primitive (and tame) character components; the cancellation between those components is not preserved term by term on the removed rows. We therefore define the primitive contribution after imposing this exact predicate, rather than asserting it equals the unrestricted primitive contribution. In the partial cylinder below retain that predicate also for the chosen comparison product D_C. Dropping it would spoil the result.

For a prime p|s, let `a_p=-3D_C/y0 mod p`, a nonzero class. The normalized average over primitive Dirichlet characters modulo p^2 is the difference of the complete p^2 character sum and the induced modulo-p character sum. On a unit v with v=1 mod p this gives exactly

```
1/phi(p^2) sum_{chi primitive mod p^2} chi(v)
       = 1_{v=1 mod p^2} - 1/p.
```

For a nonunit position z extend the cylinder weight by zero, as required by the actual endpoint unit condition. Combining with (1), the local function on z residues is therefore

```
F_p(z) = 1_{z!=0 mod p} ( 1_{z=a_p mod p} - 1/p ).                    (2)
```

There is a small but decisive exact cancellation:

```
sum_{z mod p} F_p(z)=1/p,
sum_{z mod p} |F_p(z)|=2-3/p.
```

Indeed there are p-1 allowed unit residues and exactly one of them is a_p. Thus the normalized signed mean over the full p residue space is **1/p^2**, not merely 1/p. For squarefree s, Chinese remaindering of primitive characters modulo s^2 means primitivity at every p^2 component, and the normalized phase is exactly `F_s(z)=prod_{p|s}F_p(z)`, with

```
sum_{z mod s} F_s(z)=1/s,
sum_{z mod s} |F_s(z)|<=2^{omega(s)}.                              (3)
```

One could also state the mean among unit positions as `1/(s phi(s))`; the full-residue formulation (3) keeps the unit-density factor explicitly and is the one needed for the CRT cylinder. If y0 were zero modulo any p, that local root would not exist and its signed mean would instead be `-(p-1)/p^2`, which is much larger in magnitude. The unit restriction above is therefore essential, not a convenient omission.

## 2. A true arithmetic cylinder allowing both designated prime slot pins

Fix W-rough m,m' of the requisite ranges (both units modulo d). Fix the actual designated ordinary prime slots p_1,p_2, also units modulo d and above W, in their allowed ranges. Require the determinant's two divisibilities

```
z=0 (mod m' p_1),       z+Delta=0 (mod m p_2).                       (4)
```

These are the correct divisibility moduli even if one of the selected prime values occurs already in the corresponding m-factor, since it is a multiplicative core slot. A common divisor of the two moduli would divide Delta. But every prime dividing them is above W and divides neither d nor the other (polylog or group-prime) part of Delta. Hence either the cylinder is empty or these two moduli are coprime. This automatically excludes p_1=p_2. We do not posit independence of their primality: they are specified genuine prime labels, and the equations here work on the actual integer cofactors remaining after them.

For the complementary fragment t keep its exact full local ratio condition. Since y0 is a unit modulo t, it prescribes one class of z modulo t, all of its coordinates nonzero. The factor s is instead tested by the normalized primitive average (3). We may also impose any finite collection of **specified compatible CRT residue-class pins** of group-prime divisibility, for example the fixed actual shared and remaining marked lists at both endpoints, with chosen prime powers if needed. Let M_g be their combined modulus after collecting duplicated primes. Assume its primes are disjoint from d and from the W-rough factors in (4), as in the usual thinned group-state setting. Those positive mark divisibility conditions fix at most one residue modulo their common modulus; incompatible conditions give the empty cylinder. More general finite specified residue conditions on coprime coordinates may likewise be combined. Thus the entire cylinder apart from the s-test is one actual progression, with modulus

```
Q_base = (m' p_1)(m p_2) t M_g,
```

coprime to s. Conditions (4) ensure that each z in it gives genuine integer endpoints `h=p_1 u`, `h'=p_2 u'` with the actual determinant `m h'-m'h=Delta`. The remaining integer factors u,u' are free in this count. Their original ordinary-slot/smooth-weight restrictions are not imposed as independent factors; doing so would require a further theorem.

On any real interval of length Z, each residue z mod s within the base progression occurs `Z/(Q_base s)+O(1)` times, with absolute rounding error independent of individual residue. Multiply by (3) to obtain the exact estimate

```
sum_{z in actual cylinder} F_s(z)
    = Z/(Q_base s^2) + O(2^{omega(s)}).                            (5)
```

This is the signed, **normalized primitive-character average**, already including unit z support. In particular a relative comparison with arbitrarily large fixed-log saving in its rounding holds whenever

```
                Z/Q_base >> s^2 2^{omega(s)} L^A                   (6)
```

with the desired A. No independent prime-pair assumption is used. Unlike the generic endpoint norm, (5) has the requisite reciprocal-square factor on the **small fragment**, even though both genuine designated prime slots and the physical determinant have been preserved. The other factor t still contributes its ordinary specified-class cost inside Q_base; this is not an extra reciprocal-square saving for t. One may take t fixed or of log-power size if desired.

The regime is numerically nonempty. For example take a compact smaller-factor exponent range `U=x^{u+o(1)}` with `u<1/2` fixed away from 1/2, both prime-slot exponents <=tau with fixed small tau, a small positive-power s exponent S=x^xi with xi sufficiently small, t of fixed-log-power size, and a fixed number of group-label blocks whose product modulus is subpower. In the adaptive reduction `Z=xD L^O(1)` with D~s t, (6) follows from the strict power margin

```
                       2u+2tau+xi < 1.
```

For example on the actual high-semiprime range one may contemplate replacing the smaller prime factor first (rather than the complementary larger one), with exponent at most 1/2-kappa and tau,xi small in terms of kappa. The fixed integer cylinder estimate (5) is valid there. It does not prove the required proxy estimate on that range because the many remaining ordinary slots still have to be restored in the arithmetic sum. In particular alpha is not being moved to another factor in the original proof without checking its full discrepancy setup.

## 3. Exact finite pattern sums and why the remaining weighted cylinder is different

Estimate (5) can be summed against a finite family of additional *specified* CRT residue patterns independent of s, with their genuine weights, as long as the corresponding moduli and total absolute rounding cost keep (6) valid. In particular every fixed group-prime mark list and compatible shared/target labels satisfy the same exact calculation; there is no small-prime modulus distribution assumption for that finite calculation. One may include extra fixed divisibility pins from either actual h factor, simply paying their prime-power products in Q_base and checking compatibility, if the remaining progression is long enough. A finite signed polynomial in such pins can likewise be evaluated termwise with the main-term factor 1/s^2 and its absolute rounding bounds. These are actual arithmetic marked cylinders, not arbitrary endpoint vectors.

There are however two separate reasons this partial relative count cannot be reported as the required summed graph estimate.

1. In the original arithmetic core h and h' must have the designated many-band ordinary prime-slot profile and residual weights, as well as marked damping and possibly parity weights. Fixing all those slots in both h and h' would mostly consume the progression length in (6); leaving them free instead asks for a weighted uniform residue calculation on the genuine determinant. The independence of a **fixed** CRT residue cylinder does not justify assigning those actual weights the product-model mean. The actual prime-slot pins in (4) show compatibility with two true primes and the determinant, but do not make the other factors independent. In the large-factor endpoint norm regime (U^2>Z) even the simplest base length in (5) need not be long; that is why (5) is stated with an explicit length condition and is not a repair of the earlier large-endpoint norm obstruction.

2. One cannot approximate an arbitrary many-prime damping/sign mask and use only a generic ordinary absolute CRT error at logarithmic scale. The signed primitive factor F_s has mean 1/s^2, but its **absolute** mean can be as large as `2^{omega(s)}/s`, by (3). If a separate approximation error is bounded just after taking |F_s|, it loses a factor of order s compared with the needed signed main scale. For example treating all unmarked group damping by a fixed-log relative absolute error, then summing it against |F_s|, does not prove the required relative cancellation at polynomial s. Exact finite patterns (as in (5)) or a sufficiently strong weighted residue replacement are essential. No such uniform weighted replacement for the original residual arithmetic cores is proved in this note.

Thus the fragment primitive averaging mechanism itself does have an exact reciprocal-square cancellation on a real, sufficiently long fixed-factor determinant cylinder, even with two specified true prime slots. This is stronger than just the comparison-major-arc prime-polynomial bound, but it is deliberately restricted to what has actually been counted. The missing analytic input is the relative cancellation for the remaining **weighted** ordinary histories and their aggregate on the true switched high-semiprime population. The fixed-power Selberg upper test and twin-prime infinitude remain unproved.
