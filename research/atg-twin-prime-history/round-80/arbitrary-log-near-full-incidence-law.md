# Round 80: arbitrary-log relative precision on a near-full real incidence law

R79 computed the conditional singular series for the real prime-parent versus ordinary marker-candidate population, at arbitrary fixed relative tolerance. Here the genuine absolute-cofactor estimate and the freedom in its marker-band start yield **arbitrary fixed inverse-logarithmic relative precision** after a subpower increase of the marker height. This is an actual correlation estimate on a specifically constructed population; it does not test primality of the other member of a twin pair.

External inputs are Hughes arXiv:2612.15815v1 Theorem 36 (primary §10, especially its uniform allowable start) and the published Dirichlet GRH. We use its actual allowed multiplicative coefficients and its absolute-cofactor error, not a transfer of that theorem to an arbitrary function of the full parent. The elementary first/last-marker setup and the state character decomposition are as in R72 and R78.

## 1. Statement

Let V be an outer dyad scale, let h be a six-unit actual integer in (V/2,V], and let M<=(log V)^C with (M,6)=1; prescribe any unit r modulo M. Require (h,M)=1. Put g=(r-2,M), m=M/g, h0=gh. Fix desired exponents D,E>0 for relative precision and exceptional proportion (and any fixed inverse-log rarity exponent for subsequently selected h).

At the parent scale X write L=log X, H=log L. Choose fixed Hughes parameters K0,B at a sufficiently large fixed accuracy A, but replace its low start by

    w_1=H^3,    w_i=16^(i-1) w_1,
    Y0=exp((3/2) sum_{i<=K0} w_i),    w=L^B.

For all large X this start satisfies C_flat log L<=w_1<=L^kappa for the fixed kappa>0, exactly the permitted range in Theorem 36. Its marker prime products a have log size O(H^3), uniformly with K0 fixed; they are not fixed logarithmic powers. Choose X/(Y0)=gV, which has a large increasing solution since log Y0=O(H^3)=o(L). Let A(h) be the exact ordinary candidate set of genuine marker products with

    X<ah0+2<=2X, ah0=5 mod6, ah0+2=r modM.

Put

    A_*(h)=sum_{a in A(h)} 1/log(ah0+2),
    P(h)=#{a in A(h): ah0+2 is prime},
    K(h,M)=3 product_{p>3}(1-1/(p-1)^2)
                     product_{p|h M,p>3}(1-1/(p-1))^(-1).

Then, with a setup depending on the fixed exponents, outside O(V L^-E) exceptional h one has

    P(h)=K(h,M) A_*(h) (1+O(L^-D)).                         (1)

Uniformity can include every (M,r) in the indicated polylogarithmic range simultaneously by increasing the fixed A. For polynomial-height distinct high-prime tuples h the same exact decoding of the high part holds (more generally all selected factors must exceed all marker factors, e.g. their logs >>H^3). The remaining marker factor has log height O(H^3), so the selected log fraction is 1-O(H^3/L). General h need not have that high support: (1) then counts literal incidences (h,a), not injective root labels.

## 2. Accurate model on the same genuine markers

The Cramér model is exactly Lambda_w(n)=product_{p<=w} p/(p-1) 1_{p not dividing n}, in the external paper's definition. For fixed product a' of all earlier marker primes, the final prime ell is in its original interval (P1,P1'] with P1>exp(1.4 w_K0), P1'/P1>=3/2. These interval estimates in the proof of Corollary 37 hold for any such start, by the displayed exponent inequalities; the start only appears through w_i, all tending to infinity. The final marker class modulo 3m is reduced. Each p>3 up to w not dividing hM deletes precisely one reduced class of ell; all other tested primes are automatically passed. The required local density is 1/(p-1).

Use even and odd inclusion-exclusion truncations at consecutive degrees J around H. For the positive local densities,
    sum_{3<p<=w} 1/(p-1)=O(log H),
so the gap of the two truncations is bounded by
    (C log H)^(J+1)/(J+1)! = exp(-H log H+O(H loglog H)).
This is smaller than every fixed inverse-log power in X, even after division by the main survivor product, at least c/H. The prime support of every used divisor d obeys d<=w^(J+1)=exp(O_B(H^2)); its coefficient has absolute value at most one. Their total number is at most exp(O(H^2)). All the actual reduced progression counts modulo 3md are supplied by Dirichlet GRH with error O(sqrt(P1) polylog(P1*3md)), uniformly in the class and in subintervals. After summation this is exp(-c H^3) relative to the main P1/(log P1 phi(m)) times the survivor factor, since m<=L^C and log P1>=1.4*16^(K0-1) H^3. Thus unlike the fixed logarithmic marker start, the growing degree is harmless here.

This comparison also holds for the positive smooth weight 1/log(a'h0 ell) on the last prime interval: partial summation of the uniform subgroup counts multiplies their absolute errors by O(1/L) and supplies exactly the same weighted base integral in every reduced class. Its total variation and supremum are O(1/L); the full interval main is of order P1/(L log P1 phi(m)). The same statement without the sieve gives the actual weighted candidate count there. Replacing log(a'h0 ell) by log(a'h0 ell+2) costs relative O(1/(XL)), uniformly.

Multiplication by the exact Cramér normalizer gives the common weighted model main

    sum_{a in A(h)} Lambda_w(ah0+2)/log(ah0+2)
                      = K(h,M) A_*(h) (1+O(L^-D))           (2)

where B is first chosen sufficiently large compared to D (the Hughes theorem allows its threshold exponent to be enlarged). Indeed the finite model product differs from K(h,M) by relative O(1/w+L/(w log w)): the second term bounds omitted prime divisors of hM above w. This is O(L^-D) if B>D+2. The proof is uniform over all actual last-prime intervals and a' and therefore over h. No averaging error is incurred by summing the same actual prefixes. In particular A_*(h) >= c Y0/(L H^3 phi(m)); the ordinary complete earlier marker-band reciprocal products are bounded below by constants, and the last-prime interval has logheight comparable to H^3.

## 3. Remove the log weight without losing a fixed logarithmic order

The naive replacement of log(ah0+2) by L in the true count would leave a relative O(1/L) error, which is too coarse for arbitrary-log precision. Instead use

    1/log(ah0) = integral_0^infinity a^(-t) h0^(-t) dt.

For each t>=0 the function xi(a)=a^(-t) is an allowed multiplicative coefficient in the closed unit disk. For the state restriction multiply it by the Dirichlet characters modulo m and, if required, by chi_3, using the exact normalized character average and the bounded h-dependent outer phases from R78. The absolute-cofactor theorem is uniform over these coefficients. Since h0>=X/(2Y0), integrating the absolute error gives

    sum_{h0 in outer dyad}
      | sum_{a in state and sign} [Lambda(ah0+2)-Lambda_w(ah0+2)]
                                      /log(ah0) |
       <= O(X L^-A) integral_0^infinity (X/(2Y0))^(-t) dt
       = O(X L^(-A-1)).                                   (3)

All sums are finite, and the integral of the absolute majorant converges, so the integration is justified. The error from using log(ah0+2) instead is negligible at every fixed-log scale: the relative difference of reciprocal logs is O(1/(XL)), and the sum over all actual integer parent occurrences is <=X^(1+o(1)) by the divisor bound, with Lambda and Lambda_w at most polylogarithmic times the usual weight. At genuine primes the exact reciprocal log gives weight one. All proper prime powers together contribute at most X^(1/2+o(1)) to the weighted incidence, which is power-small compared to X/Y0.

For each h the target main in (2) is >=cY0/(L H^3 phi(m)). Markov applied to (3), with relative threshold L^-D at that lower scale, excludes at most

    O(g V H^3 phi(m) L^(D-A))
           + V^(1/2+o(1))                                  (4)

products; the second term includes the proper powers. Choosing A>D+E+3C+5 (with the further fixed source-rarity and tuple-order multiplicity exponent if needed) before the marker constants pays even the union over all M/r. This proves (1). All polynomial-log choices are fixed before X tends to infinity; no growing Hughes accuracy is invoked.

## 4. Consequence for the weighted real law and its scope

For M=1, weight each candidate (h,a) by 1/A_*(h) times 1/log(ah+2) on the ordinary candidate side, so its h projection is exactly the uniform law on six-unit h. On the true-prime side weight each prime occurrence (h,a) by 1/A_*(h); its h weight is exactly P(h)/A_*(h). This is <=O(L) for every h, since A_*(h) counts each candidate at weight comparable to 1/L. By (1) and (4), and the mean K(h,1)->3 proved in R79, the normalized h projection on the true-prime side differs from the explicit K(h,1) size-biased law in total variation by O(L^-D) for every chosen fixed D (using a sufficiently larger E to absorb the crude pointwise exceptional weights). The same statement with any nonnegative extra weight on h bounded by a fixed power of L and with a fixed inverse-log lower for its mean follows by choosing E accordingly. The normalization is always the corresponding finite-dyad K law; no unquantified limiting mean correction is being mistaken for an arbitrary-log estimate.

Thus even a moving bounded-slope temperature t<=C H/L applied to the actual h charge, for which the likelihood ratio is a fixed power of L, can be transferred with arbitrarily high logarithmic accuracy on this genuine near-full incidence population. If a root statistic is evaluated after explicitly subtracting the actual marker charge, the exact nonterminal additive identity G(p)=G(h)+G(a g)+O(1/p) for the fixed compensated F23/terminal-leaf counts minus log-slope histories gives the same moving-temperature transfer: at large nonterminal p the only local correction is the slope times log(D(p)/p), and the high-terminal compensation is additive through the children. For an arbitrary centered additive function with merely bounded local discrepancy O(1), this arbitrary-log corrected-statistic assertion would require further correction of that local term. The uncorrected root G has an extra genuine marker charge O(H^3), and its bias at these temperatures need not be smaller than 1/L. A prime comparison using this correction is numerically precise but still not the original uncorrected root measure. The fixed-temperature Gibbs population of R79 routing is super-inverse-log rare and is outside the available error budget.

The result provides a genuine distributional counterpart to a two-ended certificate, with accuracy much finer than 1/L, **only on the specified marker-candidate population**. Every selected h>1 gives a composite p-2=ah; this is not a prime-pair extraction. It cannot be extended to the full adjacent-prime problem merely by ignoring the mandatory marker factors or the compensating exact charge. The next unresolved step remains a relative joint physical comparison on the true adjacent-prime carrier or a new independent low-history source of adequate density.
