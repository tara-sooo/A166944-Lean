# R91/R92: genuine growing-mark carrier cost, lifted Hilbert norm and Type II precision audit

This addresses the proposed redesign with actual physical mark count ell=ceil(L^beta), auxiliary probe count m=ceil(L^omega), and shared-list J=ceil(m^3), with 0<beta<<omega sufficiently small and H=log L, L=log x. Unlike the earlier moving-J construction, changing ell changes the ACTUAL positive carrier; its ordinary all-prime slot part and parity constraint are retained, but the group support is now much sparser. We give explicit first/second-moment costs on that true carrier, the uniform lifted physical endpoint norm, and the full-profile outer Fourier/Type II budgets. We do not prove the separate new moving-ell ideal and physical memory contraction, or the separate positive sieve extraction: our off-diagonal conclusion is conditional on the actual uniform graph/comparison contract specified below.

Primary source: OpenAI/math fixed commit 0364b3e06d1c3b91010358658966a9ae79491f15, #011 build/sections/03-shifted.tex (sh:marked-weight, core, endpoint-norm, endpoint-sup, stripped, comparison-norms, small-mark-extraction, four-factors through sparse-supremum), 04-weights.tex (actual weight, harmonic mass, localization and squarefree predecessors), and 05-type-ii.tex (allocation, separated-bilinear, Cauchy, exact determinant, outer Fourier). These primary files were directly inspected. R86--90 arithmetic manuscript patternwise-dirty-transfer-and-loglog-square-rough-neighbor.md provides the previous moving-J/m proof at fixed ell; the new ell ideal/dirty proof is the other research assignment and is not silently imported from a fixed parameter theorem.

## 1. Actual group's moving support and normalization

Use the ORIGINAL disjoint prime groups P_g and ordinary bands Q_j of #011, with fixed exponents a=1/10,b=1/5,c=3/10,d=2/5 (the following also works for the stated general fixed geometry). Write G=#groups. Then

       G = g_* H+O(1),   g_*= (1/5)/log 2,
       V_g=Σ_(p in P_g)1/p in [v_-,v_+],    0<q0<1 fixed.

The ordinary tuple coefficient a(u_*) is exactly that of #011, each original band with fixed r0 labelled primes and factorial normalization; the ordinary number of slots is O(H). Keep the actual group parity epsilon(u)=(-1)^(sum_(p in groups)v_p(u)), and put

       W_ell(u)=q0^(omega_P(u)-ell G) prod_g (omega_g(u))_ell/V_g^ell,
       A_ell(u)=a(u_*) W_ell(u) (1-epsilon(u))/2.

Thus this is a new genuine weighted carrier with at least ell distinct primes in EACH group. It does not claim the original ell=1 support has been left unchanged. All ordinary slot identities, disjointness of group and ordinary bands, and the even Omega(2u) implication remain exact.

Assume beta+d<1 and beta<a, as in the eventual smaller parameter conditions. Every possible product of ell or a fixed multiple of ell selected group labels has log size O(ell H L^d)=o(L). Even if the draws repeat, the product is within this bound.

Let Z_g(q)=prod_(p in P_g)(1+q/(p-1)). The exact one-group harmonic mass of W_ell on group-supported integers is

 h_g(ell)=Z_g^(ell)(q0)/V_g^ell
         =Z_g(q0) ell! e_ell((1/(p-1+q0))_p)/V_g^ell.          (1)

The derivatives count ordered distinct occurrences, and the geometric exponent sums are exactly 1/(p-1) for included primes. The elementary symmetric polynomial e_ell has this factorial because the physical list is ordered but its entries are distinct. Put Vtilde=Σ_p1/(p-1+q0)=V_g(1+O(exp(-L^a))). Then ell! e_ell/Vtilde^ell is the distinctness probability of ell independent draws with these normalized reciprocal weights, which is 1+O(ell² exp(-L^a)) by the union bound on pair coincidences. Hence uniformly on the true groups,

            h_g(ell)=Z_g(q0)(1+O(ell² exp(-L^a))).

In particular H_P(ell)=prod_g h_g(ell) is between fixed log powers (indeed comparable to prod Z_g(q0)) with exponents independent of the moving ell. The original H_Q remains unchanged.

For the parity projection, the squarefree group level with exactly ell distinct primes has unnormalized harmonic mass

              ell! e_ell((1/p)_p)/V_g^ell =1+o(1).

The next squarefree level ell+1 has mass

              q0 (ell+1)! e_(ell+1)((1/p)_p)/V_g^ell
                         =q0 V_g(1+o(1)).

Thus both parities have a fixed positive probability uniformly in ell (the two choices exchange even and odd as ell changes). Conditioning on all groups but one proves a fixed positive lower for total odd parity, not an assumed independence from the later physical size constraint.

For a group-height tail use Rankin delta=L^-d. Every p^delta<=e so (1) with p replaced in its Euler factors by p^(1-delta) gives h_g^(delta)(ell)<=C^(ell+1). For each fixed sigma>0,

  Σ_(r group-supported, r>x^sigma) W_ell(r)/r
             <= exp(O(ell H)-sigma L^(1-d))
             = exp(-Omega_sigma(L^(1-d))).                    (2)

The last equality uses beta+d<1. Conditional on the chosen distinct set of group primes, their exponents retain the independent geometric harmonic weights; a square occurs at a selected p with conditional probability 1/p. The marked-list representation of (1) shows that the number of occurring primes has expectation at most ell+C in each group: start with the drawn distinct marked ell, then each remaining prime is included with probability q0/(p-1+q0). Consequently the probability of any group square is O(G(ell+1) exp(-L^a)), not larger because ell grows. The original ordinary square loss O(H L^-20) is unchanged.

Let X_Aell=Σ A_ell(u)Psi(u/x) with the original nonnegative smooth Psi. The #011 midpoint localization argument works unchanged: leave one fixed Q_0 slot free, place the other finitely many upper ordinary slots in their fixed midpoint neighborhoods, and use (2) together with odd parity to ensure the group logarithm is less than the original fixed fraction of L with fixed positive probability. The free genuine prime then lies on a fixed-ratio interval well inside Q_0, of harmonic mass bounded above and below by constants/L. Thus

                  X_Aell asymp (x/L) H_Q H_P(ell).             (3)

This derives the true new mass (not merely the mass of an unlocalized harmonic model). Removing squareful 2u costs o(X_Aell/L) as before: the crude unlocalized upper loses at most x H_Q H_P times the square probability just proved, and divide by X_Aell/L to pay L², harmless even at moving ell. The sieve extraction is separate; (3) itself supplies no new neighboring primes.

## 2. Genuine necessary factorial cost of this sparse carrier

On actual u~x in the support of A_ell every group contains at least ell distinct primes. Its indicator is bounded by prod_g binom(omega_g(u),ell). Expand these into unordered distinct sets. Each selected product P divides u and P<=x^o(1), so the fixed-dyad multiple count is O(x/P) uniformly. Thus

  # {u~x : A_ell(u)>0}
       << x prod_g (V_g^ell/ell!)
       = x exp(-G ell log ell+O(G ell)).                       (4)

The lower X_Aell from (3) is nonetheless x times a fixed reciprocal-log power. By Cauchy on the actual support, for bounded nonnegative Psi,

     Σ_(u~x) A_ell(u)^2 Psi(u/x)
       >= X_Aell² / Σ_(u:A_ell(u)>0) Psi(u/x)
       >> x exp(G ell log ell-O(G ell+H)).                     (5)

Thus the squared weight necessarily has a positive factorial penalty on the **actual new carrier**. This is not a lower on the signed Type II alpha pairing. It is also not the earlier R84 positive row-labelled-projector moment counterexample: (4)--(5) concern genuine integers in the proposed redesigned source itself, with its full ordinary profile and parity weight.

For a more explicit check the same scale follows by choosing squarefree group configurations with exactly ell primes in every group, adding one extra distinct prime in a single group if total odd parity requires it. Their group logarithm is deterministically o(L). The group squared harmonic mass at multiplicity ell is ell!/V_g^ell times 1+o(1); at ell+1 its ratio to that level is q0²(ell+1)V_g(1+o(1)), bounded below. Choose squarefree ordinary tuples (a(v)=1 there), and do the same actual midpoint localization with the Q_0 free prime, excluding its finitely many possible slot repetitions. This gives (5) directly with the factor (x/L)H_Q times prod_g ell!/V_g^ell, up to uniform constants and negligible collision losses. No assumption of actual density of high simultaneous prime pairs enters.

For later uniform pointwise estimates one has the exact elementary inequality
       
     q0^(j) (ell+j)_ell/V_g^ell
        =ell! V_g^-ell q0^j binom(ell+j,ell)
        <=ell! V_g^-ell (1-q0)^(-ell-1)

by summing the binomial series over j>=0. Consequently

       sup W_ell <= exp(G ell log ell+O(G ell+H)),             (6)

and the same bound with sum_g t_g log(t_g+2) applies to the moving nonraw counts t_g<=m+ell. The carrier's pointwise weight is NOT a fixed log power at ell=L^beta. Because G~g_* H and log ell~beta H, the actual leading squared harmonic cost in (5) has exponent g_* beta ell H².

## 3. Sharp reciprocal overlap bound and actual diagonal

The necessary penalty (5) is not paid twice. For any group and nonnegative integer t count the two ordered distinct t-lists used in (omega_g)_t². If their prime overlap has cardinality j, there are binom(t,j)^2 j! ways to prescribe the overlapping slot identification. The union (2t-j) labels has reciprocal product sum at most V_g^(2t-j), ignoring any additional collision restrictions for an upper. Normalize by V_g^(2t). The total union reciprocal cost is therefore at most

 C_g(t)=Σ_(j=0..t) binom(t,j)^2 j! V_g^-j
       =t! V_g^-t Σ_(h=0..t) (t)_h V_g^h/(h!)²
       <=t! V_g^-t exp(2 sqrt(t V_g)).                         (7)

The last inequality follows by bounding (t)_h<=t^h and comparing the series with the square of Σ_{h>=0} (sqrt(tV_g))^h/h!. No growing-order divisor moment is used. For t=0 it is one. Dropping the damping in W_t² only increases its nonnegative value; (7) is the resulting genuine list-product upper. Across groups it has log bound Σ_g t_g log(t_g+2)+O(Σ_g(t_g+1)). For t_g=ell it matches the leading exponent of the actual lower (5).

Here the source invariant core after the ordinary allocation has the original fixed divisor-power and coefficient bounds. On a true physical v=mn=2u+1 (or the +3 version v=2u+3) with group product P|u from two lists, v is reduced mod P; since all group primes exceed 3, the reduced class for v is 1 (or 3). Also u_*, the ordinary part, divides u/P. The actual fixed-degree positive divisor moment over the progression gives

   Σ_(v~x, P|(v-c)/2) tau(v)^A tau(u_*)^B
                                 << (x/P) L^C,                (8)

for c=1 or 3, fixed A,B, uniformly in the actual P=x^o(1). To verify (8) use Cauchy, the reduced progression divisor-moment bound of R83 (proved there by short-divisor packing), and the unrestricted fixed moment of tau(u/P) on its actual interval of length ~x/P. Odd parity and any further original masks can be discarded in this positive upper. The use of tau(u_*) avoids an unnecessary growing divisor factor from P; even if one uses tau(u) the extra tau(P)^B would cost only exp(O(ell H)) here, below the leading cost.

In original #011 §05, e in the initial separated branch contains only ordinary slots. The nonnegative inner Cauchy enlargement may admit other e, so we do NOT retain a group-free predicate in its later signed off-diagonal. On its diagonal u=eh, every actual divisor label of h is a divisor label of u. After dropping the damping, W_ell(h)^2 is bounded by prod_g (omega_g(u))_ell^2/V_g^(2ell). Also tau(h_*)<=tau(u). The original divisor-multiplicity enlargement then gives

  N_diag <= L^C Σ_(v~x) tau(v) tau(u)^3 
                       prod_g (omega_g(u))_ell^2/V_g^(2ell)
          << x L^C prod_g [ell! V_g^-ell exp(2 sqrt(ell V_g))]
                       exp(O(G ell)),  u=(v-c)/2.              (9)

For the last estimate expand the two ordered lists as in (7), and apply (8) in the slightly enlarged version tau(u)^3<=tau(P)^3 tau(u/P)^3, costing at most 2^{6G ell}=exp(O(G ell)), since P is a squarefree union of at most 2G ell labels. This is smaller than the leading factorial exponent. Both #011 and +3 Cauchy versions have the same bound without a nonperiodic constraint on enlarged e. On the signed actual off-diagonal W_ell(h)=W_ell(z) still holds exactly because m' is Wrough, whether or not the enlarged e contains group primes. If a single additional bounded mask is imposed it only decreases this diagonal envelope.

The log loss in (9) is G ell log ell+O(G ell+H) = (g_* beta+o(1)) ell H². It has the same first-order coefficient as (5), rather than the factor two from simply taking the squared supremum (6). We make no assertion that this envelope is attained by a particular restricted signed alpha and branch: (5) proves a necessary factorial cost for UNIFORM positive carrier squared norms, not such a diagonal lower.

## 4. Two useful uniform absolute bounds on the raw carrier

A single copy of the group weight has normalized list reciprocal sum <=1 exactly for every ell. With the original positive divisor moments and any genuine fixed bounded-degree ordinary coefficient envelope, the same CRT argument bounds its total on a physical polynomial-height dyad by X L^C independently of ell. This pays original pre-Cauchy Fourier tails without the squared-weight cost.

There is an equally useful bound on the actual raw shifted **two-endpoint** correlation. For all nonzero integer k in the proposed range with |k|<min group prime, any group prime dividing both z and z+k would divide k, impossible. Thus the two actual selected lists give disjoint products P,P'. On their physical joint CRT

                   z=0 mod P, z=-k mod P',

write z=P r and z+k=P' r'. Each quotient is in its reduced progression modulo the other product, both at polynomial positive height, and z_* divides r, (z+k)_* divides r'. The R83 fixed-degree progression divisor moment and Cauchy on the same CRT give

   Σ_(z~Z, P|z,P'|z+k) tau(z_*)^A tau((z+k)_*)^B
                                  << (Z/(PP')) L^C.

Since the products are x^o(1), the range is power-long. Each side's normalized reciprocal list sum is at most one; the disjointness restriction only reduces the double sum, with NO factorial overlap factor as in the diagonal. Dropping damping and all complex phases, the actual raw upper is therefore

   Σ_(z~Z) |F(z)G(z+k)| W_ell(z)W_ell(z+k) << Z L^C.           (10)

This uses F,G of the true invariant ordinary cores, or their actual fixed divisor-power envelopes, with group-free m and designated prime slot. It also holds with bounded extra masks, all kept on their real positions. It is an upper at the actual raw harmonic scale independent of ell, sharper than the bound from two pointwise suprema. It pays post-Cauchy raw Fourier tails even when the parameter K_0 moves.

There is also a raw **lower** which clarifies why moving marks themselves do not produce signed cancellation. This statement has F=G=1 (so no centered-row hypothesis and no assertion of the original full prime-slot endpoint support). For the same k in a fixed dyad, expand the true two disjoint labeled mark lists. Their normalized reciprocal mass is 1+O(G ell² exp(-L^a)) by independent reciprocal draw collision bounds. For each fixed disjoint pair of lists, a group prime outside both lists can divide either position in two distinct residue classes, with total probability 2/p, in the exact joint CRT model. Selected primes cannot occur at the opposite endpoint. Damping at unselected primes therefore has local expectation 1-2(1-q0)/p. The independent positive omission polynomial with degree O(H²) has arbitrarily log-small relative factorial gap (total harmonic hazard O(H)), and its moduli and count together with the active lists are x^o(1). True integer rounding in the same power-long position interval is negligible; removing all selected primes from the local product changes it by 1+o(1) uniformly. It follows that the actual unsigned harmonic pair mean is asymptotic to the fixed-log-size positive product

          prod_(p in groups) (1-2(1-q0)/p).

In fact with the actual parity twist at each side the true signed mean is

 (1/Z) Σ_(Z<z<=2Z)
      W_ell(z)W_ell(z+k) epsilon(z)epsilon(z+k)
          = (1+o(1)) prod_(p in groups) (1-2(1+q0)/p)
          >= L^-C.                                           (11)

Here every selected prime appears exactly once outside a negligible square event, and the selected count 2ell G is even. Squares at selected primes cost an extra 1/p; at fresh group primes a square costs O(1/p²); their conditional actual CRT cost is exponentially small after the normalized list sums. On the squarefree hit pattern each unselected occurrence has multiplier -q0, giving the displayed signed local factor >0 for all large x. To justify the signed CRT comparison without applying a positive Bernoulli inequality to negative factors, first discard lists of more than O(H²) further hits by the positive factorial-moment bound in the actual joint progression (degree O(H²), all moduli x^o(1)), next enumerate the remaining distinct actual hit lists and use positive upper/lower omission polynomials for no other hit. The signed parity and damping is constant on each retained hit list. Summing their positive approximation errors costs at most a fixed log power, since the total harmonic hit mass is O(H). The local product in (11) is itself a fixed inverse-log power, so these errors are negligible relative. This is a true positive signed raw-block example with NO centered invariant core. It establishes neither a lower for the original signed actual candidate correlation nor an impossibility of the proposed ideal residual; it shows the mark count growth, even with parity, is not in itself the needed cancellation.

## 5. Lifted physical Hilbert norm does not inherit the raw factorial penalty

In the original physical graph, M=J+ell ordered distinct actual divisor labels per group, with state mass prod V_g^-M. If J=m³ and 3omega+d<1 then every such full product P has log size O(M H L^d)=o(L). For the actual mark-independent invariant core F and cutoff, with its original fixed ordinary coefficient bounds,

     Σ_(n~X, P|n) |F(n)|²
        <= L^C Σ_(v~ X/P) tau(v)^4
        << (X/P) L^C,

since n_* divides n/P. The normalized reciprocal sum over the full actual lists is <=1 exactly as in #011, independently of ell,J. On a physical state its half-damping q0^((omega_P(n)-M G)/2) is <=1. Therefore the actual lifted vector has

                    ||F epsilon half-damping||² <= X L^C,     (12)

uniformly in the moving ell,J. Pointwise the same vector has absolute value <=|F(n)|<=exp(O(sqrt L)), because the actual m,p in the invariant core are Wrough and the remaining ordinary divisor decompositions have at most O(sqrt L) high factors to assign to them. This is the original endpoint sup argument. In particular the raw factorial necessity (5) is NOT a factorial factor in the normalized marked-state Hilbert norm (12).

The actual full product of shared/free labels has log size O(J H L^d), and the extra integer shift at the precision below has log |k|=O(ell H²). If 3omega+0.52+d<1, beta<omega, their total is o(L^0.52). In the original local physical PSD/Hölder pairing step with moment R=ceil(L^0.52), the logarithm of the support/block-size factor divided by R, and the logarithm of the endpoint pointwise bound divided by R, are both bounded (indeed o(1)). With the old proof's normalization this is exactly the same endpoint pairing loss as R90. No new factorial norm growth is inserted outside the proposed signed physical moment. We are NOT conditioning the internal moment on chosen row labels; the R84 actual row-labelled positive lower remains a separate obstruction.

For actual stripped nonraw comparison endpoints t_g=ell+|C_g|<=m+ell, with bounded marked test on big groups, (7) and fixed ordinary moment give

       Σ_(w~Y)|U(w)|², Σ_(w~Y)|V(w)|²
                    <= Y exp(O(H (m+ell)log(m+ell+2))).

The same upper follows from (6). This larger factorial bound belongs to the nonraw comparison estimates, whose moving precision already pays such costs. It is not the lifted norm (12). Let P_*= (m+ell+1)log(m+ell+2), so these bounds are Y L^{O(P_*)}. The source small-mark extraction into four factors remains exact for one of the growing ell small marks outside small-group squares: the extracted mark factor is 1/V_g independent of ell, because ordered marks downshift by one. The resulting residual factor contains the remaining marked coefficient with sup <=L^{O(P_*)}, and the original fixed ordinary divisor powers. The small-square error is bounded by Y L^{O(P_*)} exp(-L^a), still negligible if omega<a. The four-factor collapsed coefficient square norm is L^{O(P_*)}/U_0 on each dyadic length U_0 by the same fixed divisor-moment argument as the source (there are only four convolution factors). This is valid even though the raw mark count grows.

## 6. Full-profile comparison and Fourier margins, given the moving ideal contraction

Assume the other R91 graph argument proves the uniform growing-ell physical moment/pairing contract with exponential-log accuracy exp(-b_g ell H²), where b_g>=c_fixed(omega-beta)>0 after beta is sufficiently small, for allowed input character moduli, shift and Mellin frequencies <=L^{C P_*} (any prescribed fixed large controlling C). This is the intended gain from theta_m≈2(ell/m)^ell on the actual symmetric big-block construction together with its separate dirty/nonraw estimates, not an already proved consequence of a fixed-ell theorem in this note. In addition require its comparison coefficient/absolute bounds L^{O(P_*)}, as in the moving R90 proof verified there for fixed ell and now the proposed new ideal.

The following confirms that the #011 full ordinary profile does not lose this gain at the endpoints or in comparison/tail separation. Choose the fixed omega small such that

        3omega+0.52+d<1,        3omega<a,        2omega<c,
        omega<a,               beta<omega,

and beta sufficiently smaller than omega and the fixed geometry constants. These are all possible for the original a,b,c,d. In particular P_*H=L^{omega+o(1)}=o(L^a), ell H²=o(P_*H). The following bounds hold uniformly as x grows:

* Shared-list stripping: the total number of possible collision positions per draw is polynomial in J,m,ell,H,L. Each original independent reciprocal atom is O(exp(-L^a)). The worst damping loss on an overlap is q0^{-2MG}=exp(O(JH)), which is dominated by exp(-L^a) as 3omega<a. The remaining actual marked endpoints cost at most L^{O(P_*)} by (6),(7) and fixed ordinary moments. Thus shared-overlap error is exp(-L^a+L^{3omega+o(1)}), smaller than any needed moving precision. A free auxiliary label dividing an endpoint costs its actual reciprocal factor by division of the position, with similarly bounded residual weight. All free labels are big; their exp(-L^c) suppression dominates the polynomial slot count and L^{O(P_*)}. The common sign cancellation under shared dilution is an exact multiplicative identity for every ell, irrespective of overlaps. The original stripped raw pattern has exactly W_ell at each actual endpoint.
* Nonraw comparison endpoint norms, minor arc free-product atom bounds and absolute kernel/cell expansions all lie in L^{O(P_*)} after normalization by their actual height. For product atoms this follows from the exact ordered-slot factorial bound prod k_g! / (V_g^{k_g} n), k_g<=m, and for endpoints from §5. Both nonempty free products are larger than exp(L^c) up to fixed ratio; their upper log-heights O(m H L^d) are subpower. Cutoffs L^{C P_*} may therefore be chosen to win any prescribed L^{-A P_*} in the original normalized bilinear minor-arc multiplier, with fixed C sufficiently large. The all-center count including the shift costs L^{O(P_*)}. All such small modulus prime factors remain below every actual group prime and W.
* On major arcs the original four-factor Mellin local inequality has a fixed number of convolution factors, even at moving ell (the remaining true marked profile is absorbed in d_r). Its norm/tail costs are those just checked L^{O(P_*)}. Choose time cutoff T_0=L^{C P_*}Y/mathscr H with mathscr H the actual free-product bandwidth after the rational cutoff; it is smaller than Y by the exp(L^c) margin. The high moments of the small prime polynomial use the EXACT factorial inequality j_0!(C/P_s)^{j_0}, with j_0=O(L^{1-a}), not a growing divisor-power estimate. For threshold L^{-C P_*} the log of the number of exceptional separated time intervals is at most

             O(L^b+L^(1-a)(H+P_* H))=o(L).

The source residual Gram at length >Y^.6 thus still has its original fixed-power separation and squared norm bound L^{O(P_*)}. The actual designated long prime GRH polynomial bound (power-small nonprincipal plus the oscillatory principal main) for times >=L^{C' P_*} pays all these costs. At the remaining times impose the true centered-row discrepancy with exponent C_B P_*, exactly as in the R90 moving argument, not a new whole-rough-row polynomial-time estimate.
* The original actual Wrough exact-cell proxy supports this moving discrepancy: cell width L^{-O(P_*)}=x^o(1) in reciprocal scale, so actual full cell lengths remain fixed positive polynomial height. Its exact principal mean cancels on each cell, nonprincipal bound by largest true-prime removal is exp(-sqrt L/2+O(P_* H)), and numerator/denominator polynomial-height estimates of R87/R90 stay valid. None involves the moving group factorial weights because those were not put into alpha.
* For fixed-dimensional smooth outer cutoff separations, choose frequency L^{C P_*}; a fixed sufficiently high derivative order gives errors L^{-A P_*}, paying all the absolute graph/comparison budgets L^{O(P_*)}. In original §03 outer raw cutoff the total Fourier integral norm is a fixed log power (derivative bounds fixed) independent of ell. The signed physical paired saving exp(-b_g ell H²), using (12), is not multiplied by the nonraw L^{O(P_*)} cost: those terms are separately suppressed by the major/minor bounds just described. This correct order of comparisons is essential.

Consequently subtracting the controlled nonraw comparison terms from the proved physical signed pairing gives the original full ordinary prime-slot, true parity-twisted raw shifted estimate at exp(-b_corr ell H²) for some b_corr>0 of the order c(omega-beta), with every constant chosen according to that graph contract. The bounds of §§1--5 themselves are unconditional in the stated arithmetic scope; this last signed raw estimate remains conditional on the genuinely new moving-ell graph contraction, not established by the endpoint estimates alone.

## 7. Actual Type II diagonal/offdiagonal balance and available mask scale

Return to the original ordinary-slot allocation branches of #011 §05, preserving all actual slot phases and bounded residual coefficient exponents independent of ell. Set

          S=L^K0,       K0=kappa ell H,       E_alloc=U/S.

Then log E_alloc is still of positive polynomial height since ell H²=o(L). The available ordinary logarithms and the original branch invariant have the same strict fixed margins. The Fourier factor depending on log E_alloc is a scalar phase. The number of original ordinary slots is O(H), not J or ell; e has only ordinary slots, so the original coefficient bounds for a_e,c_r are fixed log powers. Its group coefficient is exactly W_ell(h), not silently bounded by a fixed log power.

In the physical Cauchy step (see §05 of the primary source) the factor EV is x L^-K0. By (9) the diagonal contribution to its squared bound is

       x² exp{ (g_* beta-kappa+o(1)) ell H² }.                  (13)

The original off-diagonal determinant is unchanged: m'-m=2ek, h'-h=kn, z=m'h, z'=mh'=z+k in the +1 version (the +3 version replaces the last shift by 3k). The true allowed k have size O(L^(K0+C_s)) and the Z dyads have scale x L^(K0+O(1)), still subpower. These shifts are smaller than the least group prime by beta<a, and the actual reverse row congruence is exact as in the source. The normalized character sum for it has total coefficient mass one. All actual W_ell group identities on z,z' hold since row factors are Wrough and contain no group prime.

The pulled-back smooth e,n majorants in the three fixed log coordinates have derivatives of each fixed order bounded by L^{C(K0+1)(|nu|+1)}, as follows directly from U/(|k|E) and Z/(|k|UV); the same statement holds for +3. Therefore their Fourier separation has total mass L^{C'(K0+1)}, and the L^{C''P_*} frequency cutoff allows fixed-order integration by parts to suppress its omitted terms by L^{-A P_*} for any required fixed A: K0=o(P_*). The preliminary allocation/slot separations have the old fixed-log total variation and the same moving cutoff. Errors in the actual positive candidate mass before Cauchy use the one-power list bound, and after Cauchy the real raw positive two-endpoint estimate (10) pays the absolute tails with the proper group weights. Exact sizes and determinant multiplicities are kept; no untruncated Fourier tail is charged to an unrealistically small mask density.

In each retained actual term the complete h-slot coefficient and alpha are exactly the normalized true raw shifted correlation just analyzed. Summing its fixed-log factors, the O(L^(K0+C_s)) shifts, the Z dyads and Fourier mass, restoring the physical Cauchy factor, costs at most x² L^{C_5 K0+C_6} times its harmonic saving. Here C_5,C_6 are fixed independent of moving ell,J,K0, since only the original size-cutoff derivatives and determinant shifts enter. Under the stated graph contract the off-diagonal contribution is therefore

             x² exp{(-b_corr+C_5 kappa+o(1)) ell H²}.           (14)

This shows exactly how to select the slack without assuming the squared-weight cost is harmless. First choose small fixed omega so all graph/geometric margins hold, and take a positive kappa with C_5 kappa < b_corr/2 (one can use the uniform c_fixed omega lower for b_corr when beta<<omega). Then fix beta sufficiently smaller that g_* beta < kappa/2, in addition to the original graph small-map/dirty requirements of the other proof. Both (13),(14) have positive savings of order ell H². Thus the same actual Type II coefficient after taking the square root and paying original fixed-log outer allocation costs is bounded by x exp(-b_II ell H²), with some fixed b_II>0, conditional on the indicated moving graph/comparison contract. This does not depend on treating the new A_ell pointwise bound as fixed-log.

A single opposite divisor mask d can be inserted via the exact normalized product-character identity before Cauchy, as in R87/R90, retaining the actual row units and coefficients. For d<=exp(xi ell H²), choose fixed small xi relative to b_II and the original row input; its modulus fits the moving L^{O(P_*)} range and is smaller than every group prime. Summing the resulting signed bounds with the bounded divisor-polynomial coefficients over this support costs at most exp(xi ell H²) and leaves the desired saving. The original Type I, actual carriers and sieve inequalities at this moving precision are separate (the other research assignment). We do not assert a positive opposite-prime lower, nor a complete polynomial-conductor comparison.

The essential conclusions are: actual first harmonic mass of the redesigned sparse carrier does NOT incur an exponential mark penalty; its actual squared weight DOES, at the leading factorial rate G ell log ell, which must be paid in the original Type II diagonal. The lifted physical Hilbert normalization avoids this loss exactly, and the genuine disjoint raw two-position absolute estimate (10) improves the Fourier-tail accounting. After the separate moving ideal/physical contraction is proved, the original full profile admits the target exp(-c ell H²) Type II range with beta chosen sufficiently smaller than omega. None of these endpoint/diagonal bounds proves that contraction by itself or bypasses the unresolved final true twin-prime atom.
