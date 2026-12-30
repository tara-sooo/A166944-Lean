# An explicit even/odd obstruction to the remaining ordinary positive envelope

Keep the fixed R124 W'', the actual higher-rough comparison D_.001 and degree J=37 of R132. This note concerns the **ordinary geometric integral used in the existing positive upper**. It does not prove a lower for actual shifted P/A pairs and assigns no actual density to the displayed factor profiles.

There is a broad family of profiles on the new remaining domain whose W'' coefficient has a fixed alternating sign as the number of small factors changes. Its two disjoint even-degree parts already make the usual 4.094 positive multiplier envelope exceed 5.52 H, larger than the sufficient remaining signed target 4.33 H. Therefore that particular positive-only envelope cannot close the current global comparison even after the genuine R132 deletion.

## Exact profile signs

Use limiting total height 1, as in the ordinary prime-product simplex integrals of R124. Let K>=4, and let the K ordered small heights be

    .001<a_1<=...<=a_K<=.01, s=sum a_i<=.02, a=a_1.

Then add two larger heights e,f, with

    .48-s<e<=.48-s+a,  f=1-s-e.

All factors exceed the new rough threshold (boundary equalities do not affect the integral). The row is outside Pcal (at least two small factors are below every z-cut) and outside the old two-tag union U (no factor <=.001). The least four products are short. We have e>.46, f in [.52-a,.52), e+s<=.49 and e<f. In particular the B gate is open. A subset of height <=.48 either uses only small slots or uses e and a proper subset of the small slots. It cannot use f. Every small subset is short, and every proper small subset added to e is short; the full set added to e is not. At cutoff .49 the full set added to e is short as well.

Write normalized coefficients before multiplying the actual partner A or P. The lambda weights on all small primes vanish (height <=.01), while e,f retain their full weights. Therefore the B high subset identity gives B/L=-(-1)^K f: all subsets avoiding e cancel, and the missing full small subset determines the sign of those containing e. Every small singleton is A-eligible and contributes -(-1)^K to Z_A/L. There is no P-eligible weighted singleton. Each of the C(K,2) small pairs gives V_Q=(-1)^K: without e the full complement alternates to zero; with e its maximal small extension is omitted at .48. Those pairs all have weight (2.5,1). Upper pairs involving e and one small slot have V_Q=0, since at .49 every remaining small subset enters (and f cannot enter), while any f pair is out of range. Each of the C(K,3) small triples gives V_T=-(-1)^K, for the analogous missing-full-extension reason. These triples are active lower-range marks with weight (30,6) (their middle is below any table omission threshold). An upper-range triple involving e and two small slots is inactive because its middle <=.01<.095, and no f triple is short. This uses the crucial original middle cutoff, not a relaxed table.

Thus throughout this profile region

    W''/L = w_A A(y)+w_P P(y),
    w_A=(-1)^K[-f+K-2.5 C(K,2)+30 C(K,3)],
    w_P=(-1)^K[f-C(K,2)+6 C(K,3)].                        (1)

Both bracketed coefficients are strictly positive for K>=4, so even K is adverse on either genuine partner, while odd K is favorable. The equation is algebraic for the factor profile; there is no assertion that a true prime/semiprime neighbor occurs for every profile. In the limiting ordinary integrals the fixed affine boundary hyperplanes have zero measure; actual sigma=1+O(1/L) is handled by inward or outward fixed strip approximation in exactly the R124 manner.

## Explicit lower on this specific ordinary envelope

For each K consider the ordered reciprocal simplex measure for K+2 prime factors, with f dependent. On the displayed set its e integration length is a; ef<=.25 gives a lower bound for that integral of 4a. Consequently the ordinary integral over this set is at least

    I_K >= int_(.001<a_1<=...<=a_K<=.01, sum a_i<=.02)
                         4 min_i a_i prod_i da_i/a_i.

For even K the maximum of the two positive coefficients is at least
C_K=K-2.5 C(K,2)+30 C(K,3)-.52. To bound I_K below, use disjoint boxes on the small-coordinate grid: for K=4 use step 1/4000; for K=6 use step 1/2000, on [.001,.01]. Retain only boxes whose sum of upper endpoints is <=.02. If the selected sorted box indices have multiplicities m_j, their ordered integral equals the labelled integral divided by prod m_j!. Bound 4 min a_i from below by four times the least lower endpoint. Every factor's reciprocal integral on its box is exactly log(upper/lower), bounded below by its positive convergent atanh series with 32 terms, rounded down at denominator 10^18. All of this yields a genuine rational lower, with no assumption about actual shifted prime counts.

The companion certificate verifies:

    K=4 boxes 27616, I_4 >= .005164772559,
      2*4.094*C_4*I_4 >= 4.587527829454;
    K=6 boxes 2209, I_6 >= .000200754353,
      2*4.094*C_6*I_6 >= .933632261898;
    total >5.52.

The factor 2 counts the two physical orientations in the ordinary **upper-envelope expression**, and 4.094 is the same fixed positive P+A response cap used by R124/R129/R132. This calculation is a lower on the numerical result of applying that nonnegative majorant, **not a lower on its true signed or true positive mass**. Even these two distinct degree sectors (degree 6 and 8) make that particular full positive-only bound exceed the sufficient O_{h,37} threshold 4.33, before accounting for any other positive terms. A different sharper partner-dependent positive response could give a smaller cap; the present result is not an impossibility theorem for all positive comparisons. Also a genuine Q_AA lower or other genuine negative terms may change the total signed inequality. No such lower is derived here.

The new R132 rough threshold has not eliminated this opposing parity configuration. In the same arithmetic family the odd K brackets in (1) have opposite sign, and replacing them by zero loses the possible compensation. The unresolved task is to compare even and odd K actual P/A-weighted populations, or to control their total adverse signed contribution by another independent analytic input, not to assume that the ordinary simplex measure describes those true neighboring pairs. The earlier exact two-small-tag union and its negative core are disjoint from these profiles; neither is used again in the calculation.

Replay:

    python even-small-block-envelope-certificate.py

Pure exact rational finite proof of the stated ordinary integral lower. No proof of twin primes or actual simultaneous prime products.
