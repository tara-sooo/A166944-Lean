# R101/R102: periodic/smooth actual prime-shift average and the higher-pin principal sector

This extends the lead's genuine full-profile independent prime-shift average (R101, actual-averaged-prime-shifts-beyond-fixed-ideal-norm.md, SHA ec73...) to a controlled arithmetic dependence on the prime shift. The endpoint profiles may depend on its residue in a **common small modulus**, and its smooth log-phase can be separated together with the true pulled-back allocation. It gives a positive application to the principal character of the actual polynomial single-pin higher root label. We then give an independent genuine free-product calculation showing why the remaining higher residue dependence is not a low-rank shared smooth profile. This does not estimate the full nonprincipal higher-label correlation.

All arithmetic is the original #011 actual ordinary/group profile, and the exact polynomial single-pin raw lift/disintegration of R100–101 (arithmetic manuscripts polynomial-pin-root-label-disintegration-and-Wrough-overlap.md SHA5367..., averaged-bijective-row-classes-for-polynomial-pin-principal.md). The analytic inputs are external Dirichlet GRH, the actual Wrough character estimate of R99, and the lead's actual local Fourier-to-Mellin energy bound, which we use in its stated common-profile scope. No arbitrary q-dependent translated profile gets inserted into that result.

## 1. Actual prime-shift average in a prescribed common low residue class

Write L=log x, H=log L, Q=x^delta with fixed delta>0 and polynomial position height X=x^c, delta<c with fixed margin. Let beta<kappa'<kappa<1/2, where ell=L^beta is the actual moving mark count and A_x=ell H². Fix a nonzero integer j of subpower height with log |j|=o(L^kappa), as in the original small cofactor range. Fix a modulus D0 with log D0=o(L^kappa) (for example exp(O(A_x))), all its prime factors then <W=exp(sqrt L). Write w_q for the true normalized positive reciprocal weights of primes q in [Q,2Q].

For each reduced class a mod D0 we allow its own common genuine endpoint F_a,G_a, chosen before q is drawn in that class. F_a is the actual convolution of the true fine-cell centered row and the full real residual profile of the lead's theorem, with uniform norms/moving budgets. The residual factor may be different on different a. An additional permitted row character of small W-smooth modulus of log=o(L^kappa), and its permitted row-height phase, do not change the bound: in the local character expansion there is at most one principal exception (the product character can become principal), and all other true row terms have the same R99 bound. The same gcd-sector and normalized Parseval argument in the lead's §3 applies. Additional bounded periodic row factors at such a modulus can be Fourier expanded on its unit group, paying at most a subexponential exp(o(L^kappa)) coefficient cost. We require that cost, and all actual endpoint norms, be within the stated moving budget, or explicitly smaller than the final saving. This is not an assertion for arbitrary q-dependent characters of modulus q².

Let B_a(q/Q) be a smooth complex multiplier on [1,2] with uniform supremum and total variation at most exp(o(L^kappa)); it can incorporate the actual smooth reciprocal scaling or separated q^{it}, and a fixed compact interval cutoff. For any a with positive prime mass, use the conditional normalized reciprocal weights w_{q|a}. Uniformly in these actual choices,

    | (1/X) sum_{q~Q, q=a(D0)} w_{q|a} B_a(q/Q)
                          sum_n conj(F_a(n)) G_a(n+jq) |
                        <= exp(-c1 L^kappa).                 (1)

Here the row phases and frequencies are in the same permitted polynomial/subpower range as the lead's true energy estimate; in particular the applications below use the original moving Fourier cutoffs. We prove (1), including its exact rational-center dependence.

The new multiplier is

    K_a(theta)=sum_{q~Q,q=a(D0)} w_{q|a} B_a(q/Q) e(jq theta).

The actual conditional prime mass has its GRH asymptotic (relative error power-small), uniformly because D0=x^o(1). Dirichlet approximation gives j theta=A/r+b with (A,r)=1, 1<=r<=sqrt Q and |b|<=C/(r sqrt Q). Primes in the interval are units modulo both D0 and r. Expand the additive phase over reduced residues modulo r and the exact class indicator modulo D0 in multiplicative characters. The L1 sum of the additive Gauss coefficients is at most sqrt(phi(r)), by normalized Parseval. The D0-character projection has absolute coefficient sum one. For the nonprincipal product characters on lcm(D0,r), external GRH and real partial summation with the harmonic weight, B_a and e(bq) give, after dividing by the conditional prime mass, a total error

    <= exp(o(L^kappa)) phi(D0) L^C
                [ sqrt(r/Q) + r^(-1/2) ].                    (2)

The b-term here is sqrt(r/Q) Q|b| <= C r^(-1/2). All involved log conductors are O(L); the actual smooth variation cost is displayed. There is a principal main term equal to the corresponding continuous weighted prime integral times the exact *conditional finite unit average* of e(Au/r), for u mod r restricted to the compatible class a mod gcd(D0,r). This follows also directly from normalized character orthogonality on lcm(D0,r). It is not bounded by 1/phi(r) when r shares factors with D0; that mistake would miss the additional rational centers.

In detail, at a prime power p^s||r put t=min(s,v_p(D0)). For t=0 the reduced-unit additive average is mu(p^s)/phi(p^s). For 0<t<s every permitted u=a+p^t l is a unit and the normalized complete exponential sum over l equals zero, since A is prime to p. For t=s its magnitude is one. Multiplying these independent local factors, the principal conditional mean vanishes unless every shared p-power of r is entirely contained in D0 and the remaining part r/g is squarefree, where g=(D0,r). In the nonzero case its magnitude is exactly 1/phi(r/g) (and all conditional units have their true finite weights). The normalized smooth integral has magnitude <=exp(o(L^kappa)).

Set

    R0=D0² exp(L^kappa).

For r>R0, (2) is exp(-c2 L^kappa), as phi(D0) r^-1/2 <=exp(-L^kappa/2) and r<=sqrt Q. The principal term is also this small by phi(r/g)>= (r/g)/O(L^C) and g<=D0. The major arcs r<=R0 correspond to all rational centers with denominators d=|j|r and widths 1/(C' |j|r sqrt Q), up to an absolute adjustment of the constant. There are exp(L^kappa+o(L^kappa)) denominator families, every d is W-smooth of subpower height. The lead's genuine actual F-energy bound §3–4 at these d and inverse arc widths has a power-small bracket and the one-principal-exception error exp(-c L^{1-a0}H), where 1/2<a0<1-kappa. Hence their union is still exp(-c L^{1-a0}H) in relative actual F energy. The approximation to F itself is handled once in its global L2 norm exactly as in the lead's proof. The extra small W-smooth row characters just permute the unique principal character case (or remove it) in that energy calculation. All uniform allowed smooth-factor costs smaller than exp(o(L^kappa)) are harmless by the strict exponent margins.

On the major union use |K_a|<=exp(o(L^kappa)) and Cauchy with the actual F_a energy and G_a norm. Elsewhere use the minor bound and the two actual global L2 norms. This proves (1). If desired, summing (1) over all a with the **actual positive prime masses** sum_{q in a} w_q costs exactly their total one. There is no enumeration loss D0. This is a controlled classwise dependence on q, not a power-q conditioning.

## 2. True smooth q-dependence of the pulled-back raw allocation, and higher-label principal character

Fix a q-dyad [Q,2Q], the genuine small cofactor j, a branch of the actual original smooth slot allocation, and the actual row dyad U,V and root dyad Z used in its raw offdiagonal. One may take the lower allocation target E=U/(Q S) common on this q-dyad, S the original moving subpower parameter. If the analysis instead selects E(q)=U/(q S), the same argument applies. These are alternative legitimate choices of source analysis allocation target, not a post-hoc change of the actual slot coefficients. In the fixed branch Fourier separation of the original §05 the dependence on E is solely the scalar exp(i log E sum_i xi_i/s_{j(i)}); the actual slot phases and profiles are fixed once the branch and its Fourier variables are fixed. Its total coefficient variation is the same known original moving cost. Thus replacing this scalar by q^{it} when E varies smoothly causes no new arithmetic profile dependence.

The two pulled-back majorants at k=qj, in the forward convention of the original §05, are exactly

    e/E=(U/(2qjE))(exp(t2)-exp(t1)),
    n/V=(Z/(qj UV))exp(t3)(exp(-t1)-exp(-t2))
                                                  +exp(-t1)/(UV),

where t1=log(m/U), t2=log(m'/U), t3=log(z/Z). The fixed other signed constants in the adapted convention give the same smooth formula with those constants retained. Add t4=log(q/Q). The q-dependence of the first two rational scale coefficients is smooth as a function of t4 on a fixed bounded box (the first is even constant in q if E(q)=U/(qS)). The fixed row-height and root-height dyads and the allowed j ranges give moving derivative bounds exp(O_N(A_x)) in all four coordinates, by the very same chain-rule argument as §05, and the original smooth majorants vanish near the nonpositive e,n regions. Hence the genuine pulled-back cutoff admits a four-variable Fourier separation with total absolute coefficient cost exp(O(A_x)). At fixed branch and Fourier variables it is now precisely a common endpoint convolution on the true row, its actual full ordinary-slot coefficients and original group/parity weights, multiplied by an independent q Mellin phase. Retain Fourier frequencies up to exp(L^kappa') (or a smaller adequate subpower cutoff with beta<kappa'<kappa). A sufficiently large fixed differentiation order makes the tail exp(-c L^kappa'), stronger than any fixed multiple of the moving precision A_x. This permits a final error of order exp(-c L^kappa') if one does not use the larger retained-main saving exp(-c L^kappa). All actual profile norms and phases stay in their required genuine ranges. No lost polynomial count of q terms is hidden by this separation.

Likewise fixed additional fresh low-literal e residue conditions outside q, e=b mod P_e with P_e of log O(A_x) and coprime to q, amount to the row difference congruence m'-m=2qj b mod 2|j|P_e after the original reverse integrality condition (with the actual powers retained). Their dependence on q is only through q mod a fixed low modulus. For each such reduced q class, use the exact finite additive/multiplicative character separation in the two actual rows; since the Wrough rows are units at these low primes, the projection costs at worst exp(O(A_x)) and is within the original stated variation allowances. Any fixed low residue caps on the true other coefficient can be expanded in the same manner only when their literal dependence is indeed through this prescribed common low modulus. Positive h' factor pins, as slot/divisibility restrictions on the actual target h', can remain in its complete actual coefficient once fixed. This discussion does not turn an arbitrary unknown high-factor e condition into a low periodic condition. It applies to the low masks and auxiliary finite expansions for which these exact congruences have been derived.

Consider now the **actual** higher root label Q_k=q² Q', Q'=2|j|, as in the arithmetic disintegration. On its q-unit sector its orthogonality expansion factors into the mod q² characters and the independent fixed low mod Q' characters. In the mod q² principal character term, the higher label phase is exactly the unit indicator; no higher root residue restriction is retained in that one term. Its external factor is 1/phi(q²). Since k=qj, the two root positions have the same residue mod q, so the q-unit restriction on the original positive factorizations is simply q not dividing the root n. All its row and residual factors are then automatically units at q. Removing that one unit mask **only in this principal term** has positive absolute cost

    O( (X/q) exp(O(A_x)) L^C )

before multiplying its 1/phi(q²) factor, with the other original separated bounded factors retained. Indeed for n=q v one also has n+k=q(v+j); tau(qv)<=2 tau(v), and Cauchy with fixed ordinary divisor moments in v on its true polynomial interval gives the displayed relative q^-1 upper. The same follows with the true group/slot weights from their known pointwise envelopes. This does not delete the pin or the unit restrictions in the full original character sum.

The principal term therefore has common actual full-profile endpoint convolutions (after the exact separations above), to which (1) applies. The actual q-dyad factor 1/phi(q²) is a smooth multiple of Q^-2 with uniformly bounded variation on this relative interval, so its variation is included in B_a, not treated as a loss in the signed average. The original q-unit deletion error is power-small relative to X/phi(q²), and the retained Fourier tails just discussed are arbitrarily stronger than the moving precision on the same scale. Consequently the higher-label principal character sum over q, with the genuine q-weights, is

    << (X/Q²) exp(-c L^kappa'),                              (3)

up to the independently retained original low harmonic/branch normalization factors. If the q-sum uses unnormalized reciprocal weights, multiply by sum_{q~Q}1/q. If X or the branch support has not been chosen common on the q-dyad, the implied statement is for each common fixed-ratio cell and its correctly weighted X/phi(Q_k) reference. The factor Q' and its original low-character normalization are retained, not counted as additional independent high row labels. One can sum the known moving total variations because kappa'>beta. Formula (3) is a genuine improvement for a concrete portion of the polynomial-pin aggregate with **both complete actual ordinary profiles**; no free-product switch at only one endpoint is needed for that principal sector. It is not the whole signed correlation with the exact high pin: the nonprincipal characters mod q² are still present with their original normalization.

## 3. A direct actual affine interpretation of the nonprincipal higher pin

For illustration keep the original forward determinant mn=2eh+1, m'n=2eh'+1. The opposite polynomial pin is q|mn+2, equivalently q|2eh+3. With (n,2e)=1, and fixed actual e,n, all integer representations lie on a literal affine line

    m=m_*+2e t,     h=h_*+n t,

and another representation at shift k=qj is t'=t+jq. In the q-unit pin sector q is coprime to e,n; q|mn+2 is one actual residue of t mod q and is preserved by the shift. The adapted convention has the corresponding fixed small translate in this residue. For the actual factor convolution before the square, this is a common affine-line profile in t, with a q-dependent root restriction. It is not the common convolution of the lead's Fourier-to-Mellin theorem in t. Dividing t's affine pinned integer by q turns this into a common cofactor relation, not an independent translation of its row and ordinary factors.

One sees the same issue directly at q². For Phi(z)=z^{-3} mod q² and z'=z+qj (or the exact known group-lift displacement), the ratio Phi(z')/Phi(z) is 1+q times a known multiple of j/z mod q. A character modulo q² splits into a tame character of the unit residue mod q and a wild character of the order-q kernel 1+q t; the latter is e(a t/q) for some a, with the tame part canceling on the ratio. The exact wild equality fixes the indicated root residue modulo q through the quotient (m'-m)/q, after m'≡m mod q is imposed. In particular averaging q does not give an independent smooth scalar phase in the nonprincipal terms. The original elementary integral reconstruction, not an invented residue condition, is what forces this.

If one attempted instead to average a long j-interval for a fixed polynomial q, splitting j into one residue modulo q would indeed fix the high root translation on the q² progression. But the original reverse reconstruction also requires m'-m divisible by 2qj. Its extra modulus j now changes with the averaged j and cannot be dropped at no cost. Thus the high label alone could be frozen by this alternative averaging; the full integer reverse parametrization has an additional arithmetic dependence. This is why (3) was obtained without changing that integer relation and why it remains only the principal sector of its exact expansion.

## 4. True polynomial pin family on an actual complete-source free product

There is a useful exact quantitative test of the remaining nonprincipal dependence, on the genuine source ordinary factors rather than on arbitrary synthetic integer functions. Freeze actual e and the actual complete-source fixed factors A, and retain a true free top ordinary product R=h/A as in the existing one-complete-side free-product GRH switch. It is a product of a fixed number of actual polynomial-height prime slots, with the original positive labelled weight and an admissible smooth product dyad restriction. Use its normalized positive law in a genuine interval of product height Y=x^{r+o(1)}, r>0 fixed, with the actual reference reciprocal mass bounded below by x^{-o(1)} in the corresponding normalization. This is, for example, the strict positive full free-slot interval of the previously verified true free-product switch; we do not assume a relative positive law in an arbitrarily tiny signed cell. The conditional version with an extra fixed compatible reduced modulus M0=x^{h+o(1)} is allowed when its actual positive principal reference and GRH error have the same margin.

Choose the actual q-prime dyad below the retained free prime slots so these products are units at all tested q. Delete q dividing 2eA or the fixed base modulus; since q is polynomial height there are only O(1) such prime divisors from these fixed integers. Let p_q=1/(q-1), c_q=-3/(2eA) mod q, and define the true normalized centered functions

    V_q(R)=(1_{R=c_q(q)}-p_q)/sqrt(p_q(1-p_q)).                (4)

These are the actual opposite pin q|2eh+3 (h=A R), minus its principal reduced-unit mean. The permitted other sign changes c_q by its actual unit constant and do not affect the proof. They are not the entire q² root-label coupling: it already suffices to examine this literal arithmetic part of it.

Under external GRH and the actual fixed-k free-prime-product character estimate (the same prime-slot product polynomial estimate used for R90/R100), the absolute error in the normalized probability of every reduced class mod q or qq' is at most Y^-1/2 x^o (or M0 Y^-1/2 x^o in the extra conditioned version, coming from division by its actual principal base mass). This follows by normalized character expansion, holding the genuine positive product/phase restrictions at their stated smooth cutoff and fixed prime-slot margins. Distinct q,q' are coprime and the unit-class principal probabilities are exactly p_q and p_q p_q'. In particular the actual normalized Gram matrix of (4) satisfies

    <V_q,V_q> = 1+ O(Q M0 Y^-1/2 x^o),
    <V_q,V_q'> = O(Q M0 Y^-1/2 x^o)  for q != q'.

There are N~Q/log Q such genuine primes. If

    2 delta + h < r/2                                        (5)

with fixed margin (h=0 without the extra base), the sum bound on these errors gives Gram = I+o(1) in operator norm. Condition (5) also ensures the true free-product GRH AP modulus for qq' and M0 has its strict margin. This is an actual polynomial rank N of centered high pin tests on the true complete-source free ordinary measure, using no assumed opposite-row independence.

For any single subspace H0 of dimension d on that actual free-product space, its projection P0 satisfies

    (1/N) sum_q ||P0 V_q||² <= (1+o(1)) d/N.                 (6)

Indeed the column Gram has norm 1+o(1), so their frame operator has the same norm and the trace after projection has this bound. Since their individual norm squares tend to one, an arbitrary subpower common smooth-product dictionary (or a restricted log-product Mellin rank exp(o(L))) retains only o(1) of their total squared mass. This is not an inference that the signed arithmetic covariance is large; the centered row may pair very weakly with each of these genuine directions. It does show directly, on a real complete-source free product and in the same strict small-q regime where the one-sided principal switch works, that the full centered high-pin family cannot be represented as one small-dimensional smooth dependence on q. It is not merely the old arbitrary ideal high-degree counterexample. The common-profile and common-small-period multiplier theorem in §1 handles an actual lower-dimensional dependence, whereas these centered literal pin tests have a polynomial number of independent directions.

## 5. Remaining task

Equations (1)–(3) extend the actual common-profile prime-shift average to the genuine smooth/low-period q dependence available in the original allocation and low masks; they eliminate the higher-label principal character sector at its correct relative q² scale even with two complete true ordinary coefficients. Equations (4)–(6) specify an actual high-rank part of the nonprincipal dependence on a genuine free product, but do not provide a signed lower or an upper for the true cross-profile covariance. The q² character disintegration and the arithmetic bijective row class estimate still remove the one-complete-side switched principal product in their wider range. What remains in the full two-complete-side case is the nonprincipal higher root-label correlation, not merely a missing smooth q ratio or fixed small periodic cutoff. In particular no independent average has been applied to those nonprincipal q-dependent profiles, and no new true twin-prime supply has been obtained.

