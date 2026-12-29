# Exact group-count Fourier projection and natural-scale Chen mass on an actual macro carrier

The positive Chen macro profile of the preceding allocation note can be kept at its exact moving group multiplicities in the analytic candidate, instead of relaxing to the entire soft group weight and losing a log-power in the natural mass. We check the unit-phase generalization of the public correlation proof needed for this projection and show a genuine natural-scale weighted Chen lower on the resulting alternate macro carrier.

The scope is the actual chosen profile and its restricted allocation interval from the preceding note. We do not extend its allocation to every row exponent, choose a desired even total macro parity, or extract a true neighboring prime. For the moving version we retain the already required moving invariant-core graph contracts; this note does not prove a new ideal/physical contraction.

Primary verification: OpenAI/math fixed commit 0364b3e06d1c3b91010358658966a9ae79491f15, manuscript Prime Predecessors with an Even Number of Prime Factors, build/sections/03-shifted.tex and 05-type-ii.tex. We check their exact core, endpoint, common-dilation, small-mark separation and off-diagonal sign uses, rather than invoking a theorem explicitly stated only for the real parity sign on an arbitrary complex twist.

## 1. The exact group-count mask as a unit Fourier projection

For the same genuine moving palette, let G denote its group index set, and put

    nu_g(u)=sum_{p in P_g} v_p(u).

The prescribed Chen profile has k_g=ell in every group except possibly one group with k_g=ell+1 to select the desired odd group multiplicity. Its exact root factors are squarefree in these groups. Keep the same soft marked weight W_ell on arbitrary group-supported quantities. For theta=(theta_g) in the G-dimensional torus define

    eta_theta(u)=prod_g exp(i theta_g nu_g(u)).

This is a completely multiplicative function of modulus one, equal to one on all ordinary/non-group primes. It is uniformly bounded even though the number of torus coordinates grows. The exact multiplicity projector is

    1_{nu_g(u)=k_g for all g}
       = integral exp(-i sum_g theta_g k_g) eta_theta(u) dtheta,

where the product torus measure has probability mass one. This projects the **actual multiplicity** rather than only distinct-prime count; no multiplicativity of the latter is asserted. The Fourier coefficient mass of this integral representation is exactly one, independent of the number of groups and ell. Consequently a primitive signed comparison uniform in eta_theta may be integrated directly. One does not sum separately over the many marked tuples or multiply errors by an exponential number of group phases.

To pass between the exact multiplicity and the source's exact distinct squarefree count, note that when W_ell(u)>0 each group already has at least ell distinct divisors. Thus nu_g=ell forces exactly ell squarefree factors; when nu_g=ell+1 a non-squarefree grouping is possible but negligible under the following actual integer bound. Every group prime is >=exp(L^a), and the moving pointwise weight is exp(O(ell H^2)) with beta<a. The number of integers u~x divisible by the square of any group prime is

    << x exp(-L^a)+exp(O(L^d)).

The first term follows by the sum of reciprocal prime squares and the second by the number of candidate primes. Any ordinary labelled macro count has bounded multiplicity, and other ordinary weights have at most the previous fixed logarithmic bounds. In a bilinear sum the extra number of integer factor pairs of 2u+1 (or 2u+3) is paid by Cauchy and fixed divisor moments, giving an upper of order x exp(-c L^a+O(ell H^2)), with c>0. The same estimate handles candidate mass itself and optional bounded residue masks. It beats every prescribed multiple of the moving ell H^2 accuracy, since beta<a. Thus deleting group squares after the exact multiplicity projection preserves both the positive source and the relevant signed estimates. We use no assertion of tiny signed error for repeated low ordinary primes; their usual positive harmonic repetition loss can be paid separately when needed.

## 2. The unit phase in the actual invariant-core comparison

The original public sh:correlation theorem is written for epsilon=1 or the real completely multiplicative group parity sign. Its actual proof extends to an arbitrary unit completely multiplicative eta trivial outside the group primes, after using the conjugate phase on the first endpoint. We spell out each altered identity. This is a proof modification of the fixed-mark statement, not a literal claim that the theorem as worded already includes arbitrary eta.

The endpoint core is still

    F(n)=sum_{m p r=n_*} alpha_m chi(m) m^(i sigma0)
                     1_{p in I_p prime} p^(i sigma1)c_r,

with arbitrary bounded residual c_r, ordinary row discrepancy as in the source, and the actual designated prime slot p outside groups. Pair the physical endpoint functions F(n) eta(n) and G(n') eta(n'), with the same real damping as before, taking the usual conjugate in the first endpoint. The multiplicative phase depends only on n itself, not on the chosen marked list. Because |eta|=1, all fixed divisor moment endpoint norm and pointwise sup bounds are unchanged; the local physical transference inequality receives the same type of endpoint functions and the same ideal operator/coefficients. No phase is inserted into the actual graph kernel. The desired raw harmonic correlation now carries overline{eta(z)} eta(z+k).

In the common shared-dilation stripping step of the source, write n=D_R w, n'=D_R w'. The only place the real sign square was used is the common factor cancellation, which becomes the exact identity

    overline{eta(D_R w)} eta(D_R w')
                     = overline{eta(w)} eta(w').

It holds for complete multiplicativity even when factors overlap. The invariant ordinary cores and the real damping/mark normalizations strip in precisely the same way. All overlap exclusions and Fourier tails are bounded in absolute value, so the phase changes none of their costs.

In the comparison kernels, after the same size/phase separation, the convolutions have endpoints that are core times eta, power twists, and marked weights. Their additive Fourier norm and ordinary divisor bounds depend only on absolute values, as before. In the major-arc small-mark extraction the actual factorization w=m p_s p r' has m,p outside the groups. Consequently

    eta(w)=eta(p_s) eta(r').

The factor eta(p_s) is a constant on its group interval for eta_theta (and in any case bounded), so is absorbed in the permitted small-prime polynomial coefficient; eta(r') is absorbed in the true residual coefficient. The centred m row is unchanged. This checks the precise use of the sign in the rational-character and four-factor estimates of the source. The long-prime polynomial and minor-arc bounds use only the same absolute residual coefficients; no real-sign assertion is needed.

Finally in 05-type-ii.tex, start a separated term with a_h(h)=h^(it) eta(h) W(h) H(h_*). On squaring the two endpoints carry eta(h) overline{eta(h')}; the actual row integers m,m' are group-free, so the exact determinant identification replaces these by eta(z) overline{eta(z+k}). Apply the above correlation with the phase conjugate eta-bar to match this orientation. All smoothing, allocation and diagonal bounds are otherwise the same. This proves the fixed-mark Type II extension for any fixed group phase eta_theta using exactly the original graph inputs and coefficient/discrepancy conditions. Its constants do not depend on the individual torus angles.

For the already-developed moving-mark versions the same phase change is valid **provided the graph and comparison contracts in use are the universal invariant-endpoint-core ones**, with mark-independent endpoint functions and the stated moving norm/frequency bounds. Their physical ideal estimates do not change when a unit phase is placed on the endpoint; common-dilation stripping and small-prime/residual separation use exactly the preceding conjugate identities. We do not claim applicability of a proof with further special restrictions on its residual prime-slot coefficients or a graph whose physical inputs have been modified to include the phase. Under the universal contract there is no new moving-parameter cost. This is a precisely identified extension of the same proof, not a new correlation theorem on polynomial opposite masks. The torus projector remains valid by integrating these uniform estimates of the separated sums before any Cauchy step that would mix different torus angles.

## 3. Exact-profile harmonic mass and the actual Chen normalization

Consider the alternative macro carrier from the preceding constructive profile/allocation work: all retained lower ordinary bands have their exact r0-slot counts, all macro slots have the finite fixed observed exponent bins and bounded smooth bin factors, and the u product comprises precisely these ordinary factors and its group part. Use the original W_ell group weight multiplied by the exact projector of section 1, removing group squares as just justified. The candidate includes the genuinely constructed positive Chen roots of that profile, with exactly their original true weights. The macro number determines a fixed full parity of the squarefree ordinary predecessor; since the group multiplicity is now exact, the overall p-1 parity is fixed by the selected profile (it is not necessarily even).

Let H_low be the original retained ordinary reciprocal-slot mass. On each group with exact squarefree count k_g the unnormalized harmonic group mass is

    q0^(k_g-ell) (k_g)_ell V_g^(-ell)
                         e_(k_g)({1/p:p in P_g}).

The true distinct ordered sampling estimate from R92, with relative collision O((ell+1)^2 exp(-L^a)), gives

    e_(k_g)= (1+o(1)) V_g^k_g/k_g!

uniformly even after multiplication over all groups. Thus the group with k_g=ell contributes 1+o(1), while the possible single group with k_g=ell+1 contributes q0 V_g(1+o(1)), bounded below and above by fixed constants. The exact harmonic group product is therefore asy 1, rather than the original unrestricted soft harmonic factor of size L^O(1). This accounts for the factorial moving marks without inserting their huge pointwise weight into a mass bound.

A finite macro profile has its corresponding ordinary reciprocal-slot mass bounded by a fixed constant, as each macro band is a fixed positive polynomial exponent interval and the number of slots is bounded. For a size-cutoff upper on the exact candidate weight, leave one actual macro prime slot free (there is always at least one; indeed the preceding source had many). Conditional on the other factor labels, the supported u size interval gives a fixed-length logarithmic interval for this true prime, at polynomial height. Its reciprocal prime sum is O(1/L) uniformly; if it misses the chosen macro bin the contribution is zero. Summing over the genuine harmonic remaining slots, including the exact group weight just evaluated, gives the positive candidate mass upper

    X_candidate << x H_low / L.                           (1)

The coefficient normalization of the finitely many macro labels and possible overlapping bin bump functions costs only a fixed factor. This is a same-profile upper, not a count of an unrelated ordinary-prime cofactor pool.

The polynomial-cutoff exact predecessor Chen theorem, before macro profiling, has actual prime-count weight at least a fixed multiple of x H_mark/L^2, where

    H_mark=sum_d lambda_d P_d/phi(d) asy H_low/L.

Here the cutoff exponent epsilon is fixed, P_d asy1/(epsilon L) uniformly, and the exact group harmonic mass just computed is a fixed positive constant. The finite macro-profile selection and the exclusion of small residual counts in the preceding allocation proof retain a fixed positive fraction along the selected infinite slabs. Therefore on the exact group/projected alternative candidate the genuine Chen root mass is

    >= c x H_low/L^3 >> X_candidate/L^2.                  (2)

The same comparison is valid after applying the fixed smooth bin and overall height factors used in the positive profile selection, with constants depending on those fixed choices. We used the upper (1), so do not need to assume a full midpoint-localization lower for arbitrary macro bins; the actual positive source already supplies a lower x L^-C for X_candidate. In particular this is a genuine **natural-scale** weighted Chen lower on an analytic candidate with exact group normalization, not a lower losing an uncontrolled polynomial in log x from soft extra groups. It is valid along the actual selected slabs and profile, not for a prescribed original top geometry.

This does not yet give the full ordinary predecessor allocation for that candidate: the prior proof supplies only its restricted positive row exponent interval. It also does not select a desired parity if the observed macro count has the wrong parity. And the positive Chen source (2) is still prime-or-balanced-semiprime rather than a true neighboring prime. Thus the phase/mass bridge addresses a specific analytic-carrier mismatch without claiming the remaining full signed comparison or either original conjecture.
