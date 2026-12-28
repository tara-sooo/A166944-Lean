# R36 supplement: two designated prime slots under the exact determinant and a reused fragment twist

This note supplements `PARITY_FRAGMENT_PHYSICAL_NORM_LIMIT.md`. It separates three statements: an exact **actual determinant cylinder** count, a simultaneous large-sieve estimate for a *shared* character in two independent prime-slot polynomials, and a relative prime-class upper bound for an independent cylinder if Dirichlet GRH is used. The last two cannot be inserted into the former without recovering some genuine free cofactor averaging. The arithmetic uses precisely the R27 determinant and R35 fragment split; no cryptographic or factor-discovery task is involved.

## 1. A rigid true-cylinder count, even across the small fragment dyad

After stripping shared group factors in the original graph comparison, the two arithmetic endpoints obey

```
z=m' h,     z+k D_C=m h',     h=p u,     h'=p' u',
k=d r_0=s t r_0.
```

Here `d=s t` is the actual squarefree mask divisor split into small-prime fragment s and complementary t, `r_0` is the nonzero polylogarithmic quotient, and `D_C` is a product of group primes (D_C=1 in the raw term). The designated ordinary long slots p,p' are true primes, both in dyads of sizes P,P' much less than U, where m,m'~U. Both m,m' are W-rough, `W=exp(sqrt L)`, and units modulo d on exact masked rows. The actual cylinder equation is

```
m' u p + s C_0 = m u' p',     C_0=t r_0 D_C.                      (1)
```

The following facts concern actual integer solutions of (1), not independent random coefficients.

First, m and m' are coprime to `s C_0` because they are units modulo d, r_0 is polylogarithmic, and all group prime factors of D_C are below W. Any common divisor of `m'u` and `m u'` divides `s C_0` by (1). Thus it shares no prime with m or m', and

```
gcd(m'u,m u') = gcd(u,u').
```

This also implies `gcd(m,m')=1` for every valid masked solution. For a fixed s, the general integer solution of (1) is a one-parameter linear family in p,p'. Its step in p is `m u'/gcd(u,u') >= m`, and likewise its step in p' is at least m'. Since the two designated dyadic lengths P,P' are both much smaller than U, there is **at most one** pair of integers p,p' in their ranges for each fixed `m,m',u,u',t,r_0,D_C,s`. Their primality can only reduce this count. This needs neither large sieve nor GRH, and applies even when m,m' themselves are composite alpha-support values.

There is a stronger useful count that averages the small fragment as well. Fix all of `m,m',u,u',t,r_0,D_C` and let s range in a dyad `S<s<=2S` of the actual R35 canonical small-prime fragments. Suppose

```
4 S P' < U,    every prime p' in the designated slot is >R^kappa,       (2)
```

where the small fragment primes are <=R^kappa. These conditions are compatible with the short fragment exponent choices and the positive-power ordinary slot of R35; they are explicit restrictions on this partial cylinder statement, not silently imposed on arbitrary ranges. Then there is **at most one triple (s,p,p') across the entire fragment dyad** satisfying the actual determinant and the unit conditions.

In fact, if at least one solution exists, reduction of (1) modulo m' shows that both `m u'` and C_0 are units mod m': the right side `s C_0` is already a unit, as above. Put `C=(m u')^{-1} C_0 mod m'`, fixed throughout this cylinder. Then every solution obeys `p'=C s mod m'`. Two possible solutions would give

```
p'_1 s_2 - p'_2 s_1 = 0 (mod m').
```

The absolute value of the left side is at most 4 S P'<U<=m', forcing equality as integers. By (2) the true primes p'_i are larger than every prime factor of either fragment; hence if p'_1 and p'_2 were different, divisibility in this integer equality would force p'_1 to divide a fragment s_i, impossible. Thus `p'_1=p'_2`, `s_1=s_2`, and finally p is uniquely determined by (1). This proves the claimed count for the common complementary t (including t fixed or polylogarithmic), with the very same graph twist and the actual fixed other factors. Notice that if t, D_C or the other cofactors move with s the proof no longer fixes C; their additional averaging would have to be addressed separately.

For completeness, the two occupied ordinary prime slots in an actual masked pair cannot be the same prime: a common p=p' would divide `k D_C`, but p is larger than W while r_0 is polylogarithmic, D_C uses only group primes, and the masked endpoints are units modulo d. This observation does not replace the above progression argument, since the algebra of two prime slots still couples their values even when distinct.

These exact uniqueness facts clarify the arithmetic restriction on using fragment averaging: fixing the other actual factors in a physical edge leaves no independent pair of long primes to which a product of prime-distribution main terms can be applied. The count of at most one does **not** bound the total number of these cofactor cylinders or their signed pairing; thus no aggregate reciprocal saving is inferred from it alone.

## 2. Two independent prime-slot polynomials with a reused fragment character

There is a precise valid averaged estimate at the independent comparison-polynomial stage. For reciprocal-type coefficients `a_p,b_p'` independent of s apart from a fixed complementary twist, let `A(chi)=sum_{p~P}a_p chi(p)`, `B(chi)=sum_{p'~P'}b_p' chi(p')`. When the same fragment character occurs at opposite endpoints with opposite conjugation, its **product energy** obeys

```
sum_{s~S} 1/phi(s^2) sum_{chi mod s^2, primitive}
      |A(chi) overline(B(chi))|^2
 << S^(-2)(P P'+S^4) (sum_p|a_p|^2)(sum_p'|b_p'|^2).               (3)
```

A factor of two is absorbed in the implied constant. To see this, `|A(chi) overline(B(chi))|^2=|A(chi)B(chi)|^2`, so apply the usual primitive multiplicative large sieve to the product Dirichlet polynomial. Its coefficient at v is `sum_{pp'=v}a_p b_p'`, with at most two ordered representations by primes; therefore the squared coefficient norm is at most twice the product of the two squared norms. The index length is O(PP'), and the normalization `1/phi(s^2)` contributes S^-2 as in R35. This allows `S^4<=PP'`, rather than requiring it to fit within each prime-polynomial length. For reciprocal bounded coefficients the right side is then O(S^-2), up to fixed log factors and the tame-character restrictions already stated in R35. It is **one** fragment saving, not S^-4: the same character is being reused. As a check, the diagonal prime-product terms in its coefficient norm are real terms, not a second statistically independent modulus on which to apply a second large sieve.

If the fragment occurs as chi_s^3 and all its primes exceed 3, the primitive wild components survive the cube map with at most `3^{omega(s)}` multiplicity. Multiplication by a fixed tame twist, separately on the two slots, can be included as part of the coefficient twists if they are held fixed in the comparison, or by the corresponding justified finite sums. If Mellin frequencies vary in fixed log-power ranges one can use the two-variable variant of the Sobolev maximal argument of R35: apply the one-dimensional bound successively to the product polynomial and its derivatives, whose coefficients pick up at most log powers from p,p'. This costs only fixed log powers. Arbitrary s-dependent coefficient sequences, twists that cancel the wild component, or unbounded power-height maxima do not satisfy those same estimates. In particular (3) is an estimate for the independent comparison polynomials before imposing the determinant cylinder (1), not a new relative norm bound for the mark-dependent physical residual.

## 3. A relative independent prime-class cylinder and the missing physical step

One can explicitly see the reciprocal scale on a real arithmetic cylinder **without** the determinant restriction. Suppose the remaining multiplicative factors and the complementary modulus t are fixed, leaving two prime slots in the dyadic intervals P,P'. Impose a congruence of the form

```
(p'/p)^3=c mod s^2,        c a unit,
```

as naturally occurs after substituting the ordinary prime factors into the cubic coboundary (other fixed unit factors absorbed into c). Assume Dirichlet GRH as an external input for the prime-count estimates in this paragraph, and assume the standard short interval size margin `s^4<=P' x^{-epsilon}` for a fixed positive epsilon. For each true prime p unit modulo s, the prescribed relation admits at most `3^{omega(s)}` unit classes of p' modulo s^2: at each odd prime factor of squarefree s the cube map has kernel at most 3. The GRH prime number theorem in those fixed-size progression intervals yields, uniformly on each such class,

```
# {p' in the interval, p'=class mod s^2}
   <= (1+o(1)) (interval length)/(phi(s^2) log P')
       + O(sqrt(P') L^C),
```

where the displayed power margin makes the second term negligible relative to the main scale (the usual GRH explicit formula). Hence the independent two-slot cylinder count, summed over p, is bounded by `O(3^{omega(s)}/phi(s^2))` times the product of the ordinary prime-count scales. This is a genuine relative s^-2 class count on the independent prime intervals (with the fixed divisor-power factor), and similarly for reciprocal weights. If one includes a fixed or sufficiently small complementary modulus t it must also fit the GRH margin. No cancellation of the actual Type II residual is obtained from this upper estimate.

The exact determinant (1) changes the situation drastically: with fixed remaining factors there is at most one such prime pair, and under (2) at most one triple even while varying the small fragment. Therefore one cannot multiply these independent slot densities in a true fixed-cofactor physical cylinder and conclude that a GRH or large-sieve s^-2 saving remains. There is no contradiction between the exact uniqueness count and the independent upper count; they concern different sets, and in the fixed actual cylinder there may be a singleton rather than an averaged prime-polynomial mass. To exploit the real congruence sparsity at the desired scale `Z/(st)^2` one would need signed cancellation after varying enough of the actual cofactor/m-factor cylinders, or a relative estimate for their aggregate. The old generic physical norm, the arithmetic norm observation of the preceding note, and the separate polynomial estimate (3) do not provide that step.

The new exact cylinder uniqueness does not obstruct all possible aggregate relative methods; it only records precisely which independence/reuse of the two prime slots would be invalid after the actual determinant is imposed. The remaining fixed-power second-neighbor upper comparison and twin-prime infinitude are unproved.
