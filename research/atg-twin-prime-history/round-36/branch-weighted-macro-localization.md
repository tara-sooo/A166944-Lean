# Recovering the macro roughness factor in the original branch-weighted physical comparison

R36. This supplies the additional ordinary-product localization factor missing from the R35 harmonic slot-profile estimates. The comparison below is unsigned and uses the true physical allocation, not a model for prime-pair correlations. In particular it does not establish any strict relative cancellation of the prescribed signed proxy.

## 1. An extra exclusion is genuinely present in every real row

Use the fixed source geometry of #011 §04, R32 polynomial slack \(S=x^\epsilon, E=U/(DS)\), and actual n prime, m supported on R-rough integers for fixed R=x^σ. All cutoffs remain fixed powers, with θ+κ sufficiently small relative to b_* and κ<ε/4 as in R35. Fix the low-band cutoff J0 so that the product of **all** ordinary slots in bands j≥J0 is at most x^κ. Their actual product will be pinned, including multiplicities. The primes in the finitely many remaining ordinary bands j<J0 all exceed x^ζ0 for some fixed ζ0>0. Choose an additional fixed power cutoff z=x^ζ, with ζ>0 so small that z<x^ζ0, z<R, and the elementary upper-sieve divisor level is a sufficiently small power of each pinned interval length below. This order is consistent: J0 is fixed before ζ. All group primes are below z for sufficiently large x.

For one group the exact source expression

\[
  W_g(u)=q_0^{\omega_g(u)-1}\omega_g(u)/V_g
\]

is the sum over a chosen marked prime p_g of 1_{p_g|u}/V_g times the probability, in an independent Bernoulli q0 mask on **all other primes of that group**, that every distinct remaining group prime dividing u is allowed. This is an exact identity at each real u, including ω_g=0. Choose one mark in each group and take independent masks; the marked product is x^{o(1)}. Let P include the true whole low ordinary slot product and these marks. Then every u contributing to A0, with that actual choice and mask, has no prime ≤z in u other than a prime of P or an allowed group prime. Indeed all ordinary primes in u appear in the stipulated slots, the low bands have already been pinned completely, and the upper bands begin above z. Extra powers of primes of P may be ignored for this upper bound. The same fact holds for h in a fixed actual allocation column with the **remaining** low ordinary slots pinned; e removed only ordinary slots and no group mark. Thus a further roughness exclusion, distinct from roughness of m or primality of n, can be imposed on the residual affine form. The R35 bound that only pinned P and did not exploit this exclusion lost precisely one logarithmic factor.

Choose either k=2, the usual physical matrix, or k=3, the same matrix multiplied by the genuine pointwise indicator P^-(mn+2)>y with y=x^a and any fixed a>0. In the latter case decrease ζ so z≤y. This is an actual row restriction and creates no model distribution. We prove dimension k upper sieves in both directions.

## 2. Fixed true row and fixed true column

Fix m (R-rough) and d∼D. The simultaneous pins P|u and d|mn+2 require (P,d)=1, with no rows otherwise since their common prime would divide 3. They give one unit class n modulo Pd. Write n in that actual progression, whose integer parameter ranges over an interval of length ≍V/(Pd) (upper by a constant multiple if a shorter dyadic endpoint is used). At primes 5≤ℓ≤z outside 2Pd, the forbidden roots are n=0 (n is a true prime), u=0 (the residual exclusion of §1 whenever not allowed), and, for k=3, mn+2=0. They are distinct because m is a unit there and their mn-values are 0,1,−2. Omit all conditions at ℓ|2Pd, paying at most a fixed power of d/φ(d) since P has all primes ≥L^20. At an allowed group prime omit just the u-zero condition and keep the other k−1. All original primes n are above z. Apply a uniform elementary Selberg upper sieve on this long actual integer interval, with at most k≤3 forbidden residues per prime; the proof is the same as R32's dimension-two bound (use expected log modulus ≤3 log z+O(1) and a sufficiently small level). For each fixed mask the bound is

\[
 \ll \frac{V}{Pd L^k}\left(\frac d{\phi(d)}\right)^C
                \prod_{\ell\ {\rm allowed}}\left(1+\frac1{\ell-k}\right).
\]

All rounding is absorbed pointwise because V/(Pd) is power-large and the Euler product is at least a fixed inverse log power. Average over masks. Since group primes are ≥L^20, the averaged product is
\(\prod_{\ell\in\mathcal P}(1+q_0/(\ell-k))\ll \prod(1+q_0/(\ell-1))\le H_P\), with a bounded constant (in fact the ratio is 1+o(1)). This is the actual W1 mask correction of the source. Sum the chosen marks with their normalized harmonic mass 1 and all actual low slot products with the R35 harmonic mass \(\ll H_Q\). As the full physical branch sum is at most one we obtain, uniformly over m,

\[
 \boxed{\sum_{d,e,n}|W_{d;m,(e,n)}|\ll V H_Q H_P/L^k.}                \tag{1}
\]

Here the d sum used \(\sum_{d\sim D} d^{-1}(d/\phi(d))^C\ll_C1\), by elementary divisor expansion. For the single d retain its factor. W includes the original full bounded cutoff and parity projection; dropping positivity conditions in this upper sieve has not changed the value of W itself.

For a fixed physical column (d,e,n), put m=m0+2ed t and h=h0+dn t. Pin the actual remaining low ordinary product and group mark product P in h; n is a true large prime, P is smaller, and d is a unit mod P (otherwise no row). Thus t is one class modulo P, with parameter length \(\ll U/(deP)\), still of positive fixed power since U/(de)≳S. For primes ≤z outside 2edP the m=0, h=0, and optional mn+2=0 roots are again distinct (their mn-values are 0,1,−2); n is >z. Omit the slope primes, whose additional factor from e and P is bounded because all their primes exceed L^20. This is the same dimension k sieve on the actual m progression, using R-roughness of m. The group-mask average is the same H_P. We can retain the exact low-slot allocation weights in the pin sum, as follows.

## 3. Branch-aware harmonic profiles and the natural Cauchy normalization

Write e=e_hi e_lo, according to the fixed cutoff J0. For each e_hi that could be built from the finitely many upper ordinary bands, start the original allocation of the low slots with residual log E−log e_hi; the residual does not depend on the upper slots that went to h. For an ordered tuple \(\mathbf p\) of all low slots, let \(a_\delta(e_hi,\mathbf p)\ge0\) be its original low continuation weight of branch δ (or zero if incompatible), and let \(e_\delta,h_\delta\) be the two selected products. The sum of branch weights is at most one. Define the nonnegative, finite harmonic profile

\[
 B_e=\frac1{(r_0!)^{\#\{j\ge J_0\}}}
  \sum_{\mathbf p}\sum_{\delta:e_\delta=e_{lo}}
                            \frac{a_\delta(e_hi,\mathbf p)}{h_\delta}.        \tag{2}
\]

No independent e/h choice is made. The high tuple and branch factorial mass at a fixed actual e,h is at most one: it is a subsum of the normalized ordered representations of their actual high ordinary product, each branch weight at most one and the total branch weight at most one. Hence in the preceding positive column pin bound the actual low branch coefficient can be kept, with the high coefficient bounded by one. The ordinary low pins in h have exactly the h_δ in (2), and the group mark sum is independent of them. This gives the sharpened actual column inequality

\[
 \boxed{\sum_m |W_{d;m,(e,n)}|
       \ll \frac U{de L^k}\left(\frac d{\phi(d)}\right)^C H_P B_e.}          \tag{3}
\]

The rough-slope and group-mask costs in §2 are uniform for each pinned low tuple, so summation with its actual positive branch weight is legitimate. A zero B_e means there is no genuine column. The exact partition yields for every e_hi

\[
 \sum_{e_{lo}}\frac{B_e}{e_{lo}}
    \le \frac1{(r_0!)^{\#\{j\ge J_0\}}}
                       \sum_{\mathbf p}\frac1{\prod p}=H_Q^{lo}.
\]

The reciprocal mass of all possible e_hi is bounded by a fixed constant: it uses only finitely many bands, ≤r0 slots in each, each with bounded reciprocal prime mass. Thus

\[
                         \sum_e B_e/e\ll H_Q.                                 \tag{4}
\]

This explicitly recovers the 2^{r0} per low-band cost identified in R35 (7), instead of dropping the branch dependence. Equation (4) does not obtain another 1/L from the size of the allocated e; the algorithm itself makes e fit its target.

For clarity take |α_m|,|β_n|≤1, with α supported on actual R-rough m and β on actual prime n (the true fixed-power proxy difference has these properties). Put \(c_{d,e}=(B_e/(de))(d/\phi(d))^C\), enlarged by the same fixed C. The exact Cauchy inequality, with this positive weight at each actual column, yields

\[
 (\sum_{d\sim D}|B_d|)^2
 \le \left(\sum_{d,e,n}c_{d,e}|\beta_n|^2\right)
       \sum_{d,e,n:c_{d,e}>0}c_{d,e}^{-1}
                  |\sum_m\alpha_m W_{d;m,(e,n)}|^2 .
\]

Choose a scalar of modulus one for each d to justify the sum of absolute values; it does not change the two factors. The outer factor is \(\ll V H_Q/L\) by (4), the true number of primes n, and the elementary d average. Apply column Cauchy with |W| and then (3),(1) to the second factor. Since \(\sum|\alpha_m|^2\ll U/L\) by the ordinary upper sieve for R-rough integers, it is bounded by

\[
 \frac{U H_P}{L^k}\sum_m|\alpha_m|^2\sum_{d,e,n}|W_{d;m,(e,n)}|
             \ll U^2 V H_Q H_P^2/L^{2k+1}.
\]

Consequently on the **same actual factor dyad and mask dyad**,

\[
 \boxed{\sum_{d\sim D}|B_d|\ll x H_Q H_P/L^{k+1}.}                           \tag{5}
\]

For k=2 this is \(xH_QH_P/L^3\); for k=3, with the additional *real* positive-power roughness restriction on N2, it is \(xH_QH_P/L^4\). Since the source X_A≍xH_QH_P/L, these are the correct unsigned natural factor-dyad orders (there are O(L) first-factor dyads in a fixed exponent bin). No arbitrary log-power savings are claimed. The constant can be large and depends on the fixed sieve cutoffs and geometry; (5) is not a near-two or even a near-one comparison with an independently computed positive model main. This also does not allow summing a power collection of overlapping divisor dyads without their appropriate weights. It shows that both the low-slot split entropy and an otherwise lost macro roughness logarithm can be accounted for on the genuine objects, making the residual signed comparison meaningful at the natural scale rather than at a crude log-power majorant scale. Twin-prime infinitude remains unproved.
