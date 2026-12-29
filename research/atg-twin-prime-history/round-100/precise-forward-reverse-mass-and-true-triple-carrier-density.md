# R99: calibrated true forward/reverse prime mass and an exact candidate triple-product density for weighted Chen switching

This uses the already approved new moving carrier and its genuine +1/+3 Type II replacements (R92, R94/R95, R98). It proves two actual refinements: near-exact, and in a submaximal cutoff regime exact asymptotic, calibration of the true prime/rough source masses; and the correct natural triple-product coefficient on the **pre-true-P-prime** carrier, including the opposite rough model. The latter is a concrete part of a possible weighted Chen switch. A true simultaneous P-prime gate on this triple sector is not proved.

## 1. Common carrier and two-sided second-mask gap

As in R98 let

    P=2u+1, N=2u+3, C={u=2 mod3},
    a_C=A_ell(u)Psi(u/x) 1_C,   X_C=sum a_C,
    S_cal=the original #011 twin singular constant,
    V_3(t)=prod_{5<=p<=t}(1-1/(p-1))=2 V_1(t),
    K_2(t)=prod_{5<=p<=t}(1-1/(p-2)).

Here X_C~X_ell/2. Both P,N are odd units mod3 on C, and V_3(t)~2 S_cal V(t). The actual moving carrier parameters are those approved in R92 and R98, with the genuine +1 and now +3 exact shifted replacements, Type I remainder, balanced-box constant and fixed ordinary weights. We choose a common rough cutoff y tending to infinity with

    log y=o(ell H^2),            y<=W=exp(sqrt L),                (1)

and y below all group primes, where H=log L, L=log x. To stay in the intended increased rough range one may take log y=ell H, for instance. For each fixed small target precision epsilon all fixed extraction parameters below may be chosen first; (1) leaves room for every resulting fixed-depth second mask in the existing moving Type II estimate. The carrier itself does not change with epsilon. At maximal fixed log y=xi ell H^2 the conclusions can instead be made to any prescribed fixed coefficient accuracy by choosing xi sufficiently small after the fixed parameters; an asymptotic for every fixed maximal xi is not asserted.

We need both upper and lower second-mask tests, not just the upper used in the positive surviving-mass proof. For the second neighbor Y=P or N, split primes 5<=p<=y into the usual log-halving blocks. Let U_j and L_j be consecutive even and odd Bonferroni upper and lower polynomials of degree asymp 2(h2+j), with fixed large h2. The exact zero-hit indicator on block j is I_j and U_j>=I_j>=L_j, U_j>=0. Put

    U2=prod_j U_j,
    L2=U2-sum_j (U_j-L_j)prod_{i!=j}U_i.

Then L2<=I_y(Y)<=U2 pointwise and U2-L2>=0. This is the product telescoping inequality using nonnegative U_i. On every relevant conditional local model (bad probabilities <=1/(p-2)),

    E(U2-L2) <= C e^-h2 times the exact survival.

The sum of the relative factorial gaps over the blocks gives this by the same bounded per-block hazard argument of R27/R92. There are O(H) blocks, modulus support y^{O(h2)}, and absolute coefficients at most O(H) after collecting identical monomials. The entire support and coefficient mass cost exp(o(ell H^2)) by (1) for every fixed h2. Thus the approved actual moving Type II replacements with either U2 or L2 inserted have errors smaller than every fixed log power times x, also compared with X_C/(L log y).

When the first factor test is replaced by a nonnegative ordinary proxy B=b(m) I_W(m), a signed lower U/L polynomial must not be multiplied by inf b without care. We instead use the actual inequalities

    sum B L2 >= b_min sum I_W I_y(Y)
                         - b_max sum I_W (U2-L2),
    sum B U2 <= b_max [sum I_W I_y(Y)+sum I_W (U2-L2)],          (2)

on a fixed factor bin with 0<=b_min<=b(m)<=b_max; all sums have the actual positive candidate weight and any genuine prime-factor pin on the other factor. They follow from L2<=I_y<=U2 and the nonnegativity of the gap. This preserves the important factor 1/(L V(W)) of the rough or semiprime proxy; we do NOT multiply a signed L2 by b_min inside an inequality.

For (2) the conditional exact I_W I_y mass is evaluated by the actual Type I sieve on C, with simultaneous distinct zero classes outside 2,3. The gap mass is bounded by first upper-sieving W avoidance at depth C(log support(U2)+H^2); its positive relative error exp(-h_W) times sup(U2-L2) is negligible. The conditional local model after W avoidance is the independent second-neighbor density 1/(p-2) at p>=5. Thus the gap is <=O(e^-h2) of the corresponding conditional base mass V_3(W)K_2(y). All modulus support is W^{O(h_W)}y^{O(h2)}=x^o(1), because the moving beta<1/2. If the pinned true factor n>=x^gamma is kept below x^(1/2-kappa) for fixed kappa>0, the total nd level retains a fixed margin under the actual Type I distribution level. The integer n is uniquely recoverable as the only divisor above W; nonzero terms choose each of the two possible zero predicates at each other prime, with at most the tau(d) multiplicity of the verified R98 remainder. Thus (2) is a genuine two-sided proxy sandwich on the same source weight.

## 2. Actual prime/rough mass calibration, not merely positivity

Write Pprime and Nprime for the actual prime flags. We claim, in the range (1),

    B_y^+ := sum a_C 1_{Pprime} I_y(N)
       ~ 2 S_cal X_C K_2(y)/L,
    B_y^- := sum a_C 1_{Nprime} I_y(P)
       ~ 2 S_cal X_C K_2(y)/L.                                (3)

Both orientations are the true moving Type II extraction, not a symmetry presumption. In particular the model prime mass and true prime source can now be calibrated to the same leading coefficient at submaximal moving cutoff. If the same predecessor-squarefree condition is desired, R92's uniform squareful loss is negligible at this scale.

Here is the two-sided refinement of the original positive extraction. For small fixed b>0 the actual initial joint presieve of the tested form to x^b and the other to y has mass

    [2 S_cal X_C K_2(y)/L]
       {e^-gamma_E/b (1+O(e^-c/b))+o(1)}.                      (4)

This holds for both tested forms by the actual Type I unit classes on C, not only a lower bound. The sieve errors are uniform fixed-depth upper/lower as in R92 and R98.

We will need the BOTH-SIDED ordinary density estimate

    D_b(1)= (e^-gamma_E/b)(1+O(e^-c'/b)),                       (5)

although the original parity extraction explicitly quoted only its upper direction. To prove (5) for each fixed small b, use the actual ordinary integer dyad count for P^-(m)>x^b. The original fixed-b rough factor density, proved by finite prime-factor expansion or by summing its full-cell numerator formula over the dyad, gives (x/L)(D_b(1)+o(1)). Its equality on the dyad follows by the same largest-free-prime GRH count and bounded log-exponent region: all such integers have O_b(1) prime factors, the total GRH error after fixing the other factors is power-small, and the continuous density tends to D_b(1) since log m/L=1+O(1/L). Independently the elementary integer block sieve at cutoff x^b with the original even h comparable to 1/b, level x^(4bh+2b)<x^0.3, gives main x V(x^b)(1+O(e^-c'/b)); summed literal integer rounding errors O(x^0.3 L^C) are negligible. Mertens and x->infinity with b fixed prove both bounds in (5).

Fix kappa>0 small and partition [b,1/2-kappa] into fine fixed exponent bins (gamma,gamma']. For each bin use actual prime n in (x^gamma,x^gamma'] as a candidate least divisor of the tested form T=mn. The upper composite subtraction uses I_gamma(m)=1_{P^-(m)>x^gamma}. For the LOWER composite subtraction use I_gamma'(m) instead. This latter test counts only definitely composite tested values whose true least prime factor is the particular n: m's least prime factor is strictly above x^gamma' >= n. Such terms are disjoint across n and bins. Conversely every unbalanced surviving composite is counted in the original upper. The tested prime itself cannot enter either sum. All factor ranges retain the fixed polynomial margins required by the moving Type II theorem.

Use actual centered proxy replacements with U2 for the upper and L2 for the lower, and then (2). For the upper/lower complementary proxy use the uniform max/min of the appropriate D_gamma(1-t) or D_gamma'(1-t) over t in the bin, divided by L V(W), with o(1) numerator error. This is the same ordinary full-cell count (for fixed bins); its lower bound follows from the same exact numerator density formula, not from the upper-bound assertion alone. Indeed all complementary log exponents exceed either roughness cutoff by a fixed margin when the mesh is sufficiently fine and kappa fixed. The local pinned Wrough joint mass (section 1) gives X_C V_3(W) K_2(y) times the harmonic n-bin measure log(gamma'/gamma)+o(1). Thus upper and lower composite removals are squeezed by Riemann sums of the same integral, with error O_b,kappa(e^-h2) after normalization by 2 S_cal X_C K_2(y)/L.

By the original identity,

    integral_b^{1/2} D_t(1-t) dt/t = D_b(1)-1.

The tail from 1/2-kappa to 1/2 is O(kappa), since near that endpoint the complementary rough integer is necessarily prime (the D_t term is 1/(1-t)). Refine the mesh with b,kappa fixed. Consequently the normalized actual unbalanced composite mass differs from D_b(1)-1 by an arbitrarily small mesh and second-sieve gap plus O(kappa). The remaining balanced composite mass is bounded in either direction between zero and C_bal(kappa+1/L) times the natural normalization, by the uniform moving-carrier balanced box upper. The reverse tested form uses the literal product-three base and product-two other root, as already proved in R98.

Subtracting from (4) and using (5) now squeezes the prime/rough mass normalized by 2 S_cal X_C K_2(y)/L between 1 plus/minus a quantity made arbitrarily small: first choose kappa, then b small (so b^-1 e^-c/b small), then a fixed fine mesh and h2 large. The actual moving Type II comparison continues to hold for these fixed exponent margins; under (1) the mask supports are within its moving range for every fixed h2 eventually. The same carrier beta and ordinary slots are unchanged, and the proxy precision is an analysis choice. Let x tend to infinity after each arbitrary fixed precision choice. This proves (3), not an assumption of exact cancellation by a single fixed coarse extraction. It does not count true adjacent primes simultaneously.

## 3. True triple-product candidate density using the middle prime

Fix 0<alpha<1/3 (the weighted Chen cutoff). Let B3 denote the actual weighted count on C with

    N=q1 q2 q3,
    q_i actual primes, x^alpha<=q1<=x^(1/3)<q2<=q3,

where q2=q3 is permitted and each sorted physical factorization contributes once. No primality condition on P is included in B3. Let B3(y) be the same actual triple-product count with I_y(P) also inserted. Define the explicit positive integral

    I_alpha =
      integral_{1/3}^{(1-alpha)/2} dgamma/gamma
          integral_{alpha}^{min(1/3,1-2gamma)}
                    dt/[t(1-gamma-t)].

We prove, for alpha fixed,

    B3       ~ (2 S_cal X_C/L) I_alpha,
    B3(y)    ~ (2 S_cal X_C/L) K_2(y) I_alpha    under (1).        (6)

Both are genuine counts in the real moving carrier. The latter is exactly the P-rough model precursor of a true weighted Chen switched triple term, not that true-prime term.

The crucial choice is to keep the **middle prime q2** as the actual prime factor n. It is >x^(1/3) and, because the larger q3 is at least q2 and q1>=x^alpha, is <=x^((1-alpha)/2+o(1)), strictly below the Type I square-root level by a fixed amount. The complementary factor m=q1 q3 has polynomial height, and both are within the genuine reverse +3 Type II factor ranges. If q2=q3, keeping n as a prime VALUE counts the row just once. When they are distinct, imposing q3>=n selects the unique middle factor, not two possible large factors.

Divide log n/L into fixed fine bins (gamma,gamma'] in the compact interval from 1/3 to slightly above (1-alpha)/2, with the latter endpoint margin still strictly below 1/2. For the complementary m use the genuine ordinary test

    J_eta(m) = 1{m=a b, a,b true primes,
                 x^alpha<=a<=x^(1/3), b>=x^eta},

where eta>=1/3. The lower and upper triple counts in the bin are bounded by using eta=gamma' and eta=gamma respectively. The test is bounded by one: the lower factor a is distinguished by its interval below 1/3, the higher b by its threshold. The endpoint equality at x^(1/3) does not create a second representation; one can impose strictness consistently or discard that one power-scale value. These sandwiches preserve the actual sorted factorization at all other endpoints.

On an actual full log cell (Y,e^Delta Y] of the approved moving proxy precision, put w=log Y/L. The genuine numerator density of J_eta is

    count(J_eta on cell)
       = (Delta Y/L) [J_eta^*(w)+o(1)],
    J_eta^*(w)= integral_{alpha}^{min(1/3,w-eta)} dt/[t(w-t)],

with value zero if the upper endpoint is below alpha. This follows by fixing the actual smaller prime a and counting the actual prime b in its true interval intersected with [x^eta,infinity). GRH supplies the ordinary prime interval main and O(sqrt(Y/a)L^C) error. Summing the error over a<=2Y/x^eta with fixed polynomial lower eta gives O(Y x^-eta/2 L^C), negligible relative to the actual Delta Y/L. Reciprocal prime measures in the fixed compact exponent ranges give the displayed integral; its boundary slab tends to zero uniformly, since all t,w-t are bounded away from zero. This also verifies continuity at w=eta+alpha where the test begins. Thus the actual full-cell coefficient is (J_eta^*(w)+o(1))/(L V(W)), by the already verified Wrough denominator.

The **centered true semiprime test minus this exact full-cell proxy** satisfies the same moving row discrepancy. On principal character full cells the sum is exactly zero and the existing small log-cell variation proves the centered bound. For nonprincipal character, fix a as above and apply GRH to the b interval with its actual character; summing the same square-root error gives a fixed polynomial saving relative to Y. The Wrough counterpart uses the independently proved Wrough character estimate in the approved proxy proof. Sum the moving number of cells and partial-summation times (allowed log size o(sqrt L)); the polynomial error from the semiprime numerator and the Wrough error both beat the required discrepancy. The true coefficients are bounded by one and vanish outside Wrough. We can therefore apply the actual reverse +3 Type II theorem to replace J_eta(m) by this ordinary proxy, keeping the actual middle prime n unaltered.

For ungated B3, after this replacement the actual pinned conditional Wrough mass of N given n|N is X_C V_3(W)/(n-1) in summed-bin order, from true C Type I and its ordinary Wrough sieve. For B3(y) use the two-sided mask and the genuine conditional result (2): the main now has the additional factor K_2(y), with fixed relative error made arbitrarily small by h2. The proxy coefficient varies with w=1-log n/L+O(1/L) on each bin. Its maximum/minimum supply upper/lower bin estimates using (2); this is important for a signed lower polynomial and is why we did not replace it by a product of independent counts. The ordinary reciprocal n-prime mass in a bin is log(gamma'/gamma)+o(1). Thus, after refining the mesh, the bin sums converge to the displayed double integral: the distinction between eta=gamma or gamma' vanishes by continuity, and the same is true of the thin terminal bin near (1-alpha)/2. The factor V_3(W)/V(W) -> 2 S_cal. This proves (6), taking fixed precision/mesh large or fine first, then x large under (1), then precision to its limit. The possible genuine q2=q3 diagonal is already included by the exact upper/lower sandwich and its boundary measure; we did not assume independent primes at the two equal factor values.

The optional predecessor-squarefree deletion is O(X_C L^-19 H) from the actual R92 moving harmonic estimate (plus its superlog group-square term), negligible relative to both main scales in (6). Thus the coefficient is equally valid on that same restricted source if desired.

## 4. Chen normalization and the actual remaining weighted switch

Let 𝔠=lim_{y->infinity} log y K_2(y)>0 and use the actual forward normalization B_y=B_y^+ and S_y=B_y log y/L. By (3),

    S_y ~ 2 S_cal 𝔠 X_C/L^2.

Combining with (6),

    B3 ~ (I_alpha/𝔠) S_y L,
    B3(y)/(L V(y)) ~ e^gamma_E I_alpha S_y.                     (7)

Here the second identity uses Mertens V(y)~e^-gamma_E/log y. Thus the PRE-PPRIME candidate triple mass and its true P-rough physical Cramer-normalized version have the exact Chen-scale coefficient when y is in the submaximal range (1). For a maximal fixed log y=xi ell H^2, the same conversion is available with arbitrarily prescribed fixed small multiplicative/coefficient errors by choosing xi after the fixed extraction and polynomial gap parameters, not by taking a growing degree at fixed xi beyond the mask range.

The still-needed switched inequality is on

    B3_true(y) = sum a_C 1_{P true prime}
                          1_{N=q1 q2 q3 in the above region}.

It is not B3 and not B3(y)/(L V(y)). The actual reverse Type II used above carries only the allowed roughness divisor mask of P; it cannot insert a true Pprime gate by fiat. The new coefficient (7) evaluates the positive switched candidate distribution with the correct same-source normalization, but no theorem here compares B3_true(y) to that prime-rough proxy at its natural scale S_y. In particular using the now-calibrated B_y and B3 main in a classical unweighted Chen inequality without its remaining genuine weighted switching/remainder input would be invalid. A positive bounded almost-prime lower, a fortiori the cold prime atom of R98, is not yet supplied by this coefficient computation.

Thus R99 removes an actual coefficient/normalization ambiguity in the weighted Chen route, while leaving the polynomial switched true-neighbor sign as an explicit separate arithmetic task. No twin-prime lower or resolution of either conjecture is asserted.
