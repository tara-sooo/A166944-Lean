# R29: genuine macro-factor counts and an asymmetric prime residual

This extends the actual relative CRT of [R28, `local-cylinder-masked-crt.md`](../round-28/local-cylinder-masked-crt.md), retaining its same mask, actual m labels, designated ordinary prime slots, all group-mark weights, damping and optional common parity. Section 1 gives a fixed-relative-accuracy extension for actual positive-power prime-factor counts, without a distribution conjecture beyond the original AP discrepancy. Section 2 gives a stronger genuinely asymmetric extension with one **complete residual prime**, conditional on Dirichlet GRH. Neither treats both unrestricted macroscopic ordinary-slot residuals of #011.

Use R28 notation L=log x, H=log L, W=exp(sqrt L), d squarefree coprime 6, k=dr≠0, |r|≪L^C, Q=2|k|d, Z≈x d times fixed log powers. Write A=m'p' and B=mp for the left and right pinned products. Additional actual prime slots may already be included in A,B, provided each factor is W-rough and a unit mod Q, has a bounded coefficient of fixed log-power size, and their product ranges obey the height inequalities below. The number of added slots in this statement is fixed. Repetitions of prime values *within* A or B are allowed and counted with their powers. As before the ratio m'/m=R_{k,d}(v) is imposed in each unit class v=z mod d. For a compatible factor pair (A,B)=1 the basic progression is unique modulo M_0=dAB; incompatible pairs have no real row. The cancellation coefficient a_{m'} is assumed to satisfy R28's relative reciprocal AP discrepancy uniformly on all subintervals of its dyad, with any prescribed fixed log accuracy, including the original requirement Q≤U_0 x^{-c} for fixed c>0.

The low cylinder is C_i(gcd(residual_i,B_0)), i=0,1, where B_0 is subpower, contains only primes <W outside the small groups and is coprime to d. The fixed smooth scalar weight w(z) has support z≈Z, bounded sup norm and total variation of log-power size; put W_0=||w||_∞+Var(w). The left/right group mark/damping factors are W_ℓ and optionally the common sign ε as in #011. In the first section assume the group prime sets have all primes below exp(L^b_g), b_g<0.47, bounded positive reciprocal masses V_g, and O(H) groups, as in the source. The same assumptions apply in Section 2.

## 1. One or two fixed macroscopic bands: actual joint exact counts

Let I_h, h=1,…,s, s fixed, be disjoint prime bands of positive-power heights, with all their primes between x^α and x^β for fixed 0<α≤β<1. Let λ_h=∑_{q∈I_h}1/q tend to a fixed strictly positive constant for each h. The intervals may be chosen narrow enough to make these constants as small as desired, but are fixed before x→∞. We require, at each endpoint, exactly j_{h,i} distinct prime factors in the respective band **of its outside-group residual** (z_*/A or (z+k)_*/B). Let J_0=∑_{h,i}j_{h,i} be fixed, and K≥2 a fixed even number. Assume uniformly over the selected factor ranges, for fixed c>0,

\[
                  dAB\,x^{\beta(J_0+K)}\le Z x^{-c}.                 \tag{1}
\]

Denote the reference count probability by M_x. Its finite independent-prime law assigns, for each q in any I_h independently, no hit/left hit/right hit probabilities 1−2/q,1/q,1/q. Then

\[
 M_x=(1+o(1))e^{-\Lambda}\prod_{h,i}\frac{\lambda_h^{j_{h,i}}}{j_{h,i}!},
 \quad \Lambda=2\sum_h\lambda_h.                                  \tag{2}
\]

For every fixed compatible factor pair and v, with arbitrary signed low-cylinder and group weights as in R28, the weighted row sum with these actual count tests is

\[
 \frac{\int w}{M_0}\,\mathfrak C_{\rm signed}(k,d)M_x
 +O\left(\frac{Z W_0}{M_0}\mathfrak C_+(k,d) M_x
              \left(e^\Lambda\frac{\Lambda^K}{K!}+o(1)\right)\right), \tag{3}
\]

where C_signed is the same local scalar (for the chosen common sign) as R28 and C_+ denotes the independent local mean with absolute cylinder weights, positive damping/marks and no parity sign. Constant factors in the error are absolute for the factorial tail and may depend on the fixed counts for the little-oh. In particular the error is relative to the *same positive normalization*, not to a larger log-power crude upper bound. If the weights W_0 or C_+ vanish then the relevant rows give zero.

Here is the proof. For any band prime q not dividing ABd, its left-residual hit and its right-residual hit prescribe distinct residue classes on the basic progression index modulo q: their equality would imply q|k, impossible since q≫L^C and q∤d. For q|A, the left hit is a further q factor in z/A, hence a unique lift of the basic progression modulo M_0 q (and the right hit is impossible). For q|B interchange sides. If q|d both hits are impossible, since the endpoints are d-units. Thus the finite CRT model on these hits differs from the reference law by at most O(∑_{q|ABd,q≥x^α}1/q)=o(1) in total variation: couple the individual categorical laws, using that there are O_α(1) such prime divisors since ABd has polynomial size. There is no multiplicity ambiguity when a prime divides one of the already pinned products. The residual hit test adds exactly one further exponent on that side. Distinct band primes are independent on the combined CRT progression. Formula (2) follows by multiplying the local generating factors 1+(t_0−1)/q+(t_1−1)/q: equivalently the categorical law is within O(∑ q^{-2}) of two independent rare Bernoulli hits per prime, and each resulting binomial sum is within the same error of its Poisson law.

For exact counts, first select unordered distinct prime sets of sizes j_{h,i} at the corresponding endpoint and band. Sum the indicator of their actual simultaneous hits times the indicator of no other band hits. This is exactly the count test: on a row satisfying the exact counts there is precisely one set selection. Given each selected set, the no-other-hit indicator is bracketed by Bonferroni polynomials of degrees K−1 and K, whose difference is binom(N,K), N the number of further hits. No term with a prime assigned to both sides survives. Each remaining imposed prime costs exactly one factor q in the modulus, even if it divides A or B. Each term therefore has at most J_0+K band-prime pins with combined extra modulus ≤x^{β(J_0+K)}. By (1) all these terms retain a fixed power rounding margin. For an individual term, insert the local cylinder and the actual small mark/parity weights exactly as in R28, with their small-group Taylor depth ceil(H²) and all their pins of subpower size. They are disjoint from the band primes and the mean small-group term is unchanged under every compatible additional pin. Thus both their signed main and the positive error counts can be evaluated by the same conditional CRT. The harmonic sum of the selected pins is at most ∏_{h,i} λ_h^{j_{h,i}}/j_{h,i}!, and the absolute sum of the unsigned extra K-pin choices is at most Λ^K/K!, because their total hit intensity is at most Λ.

For clarity on the small-weight normalization of these estimates, first fix each low-cylinder residue b mod B_0 and perform its relative rounding there; after summation against the absolute cylinder coefficients the mean of their absolute values, not their sup norm, is obtained. The independent positive small-mark mean is ≥L^{-C_1}: in each group the normalized reciprocal mass of distinct ordered 2ℓ marked primes is 1−o(1) (including removal of primes dividing d), the sum of the small collision losses over all groups is o(1), and the remaining positive damping factors are bounded below by ∏_q(1+2(q_0−1)/q)≥exp(−O(H)). The subpower pin budget and the H² Taylor-tail estimates of R28 consequently give arbitrarily small log-relative errors even measured against this **positive** small-mark mean. If the absolute low-cylinder mean is zero there are no contributing cylinder residues. This justifies the factor C_+ in (3), including the rounding and group-prime-square errors, without assuming a signed local lower bound. Summing the K-pin gap gives the main error in (3) after division by the strictly positive (2). The truncated model and the actual independent count test differ by at most this same gap; allowing both errors only alters the absolute implicit constant. All fixed harmonic masses and j_{h,i} were chosen before the limit.

The same formula holds if the counts use prime-factor multiplicities (Ω within each band) rather than distinct factors: discard the event that q² divides either residual for a band prime. This imposes a two-exponent lift at that q, of probability ≤1/q², including when q already divides A or B. The extra modulus q² is allowed under (1) since K≥2. The total absolute weighted loss relative to the basic positive mean is O(∑_{q∈bands}q^{-2}+o(1))=o(1); division by (2), a fixed positive limiting probability, is harmless. It also covers repeated primes in the original pin list correctly: residual multiplicity is measured after those initial powers were removed.

As one concrete case, to have exactly one true band factor on both endpoints of a single narrow band take J_0=2,K=2. Four band-prime pins suffice; the relative error is O(e^{2λ}λ²). For two bands with one factor at both endpoints in each band, use J_0=4,K=2, six pins, and error O(e^ΛΛ²). For any fixed desired ε>0 either make the band harmonic intensities sufficiently small or choose K sufficiently large while satisfying the height budget (1). The band heights remain positive powers, not a subpower wheel. If the parameters I_h are fixed by the original source rather than chosen by us, one must test (1) and the actual Λ; the error cannot be declared arbitrarily small simply by increasing K while keeping β fixed.

In the signed correlation sum over the actual m,m',p,p', v, (3)'s leading term is M_x times exactly R28's local-cylinder signed main. Hence the same AP cancellation disposes of that leading term, after the same negligible incompatibility correction. More explicitly, define the natural positive unsigned factor normalization

\[
 \mathcal N=\frac{Z}{d}\sum_{v\in U_d}\sum_{\substack{\text{compatible factors},\\m'/m=R(v)}}
              \frac{|a_{m'}a'_m b_{p'}b'_p\cdots|}{AB}.
\]

The additional absolute error is O(W_0 C_+ M_x 𝒩 (e^ΛΛ^K/K!+o(1))). The corresponding unsigned row sum with positive scalar cutoff w_+ of integral ≍Z is asymptotic to C_+ M_x 𝒩 up to this same fixed relative error. This controls a genuine prescribed macro test to fixed relative precision even when its support is not approximated by low residue data. It is not an arbitrary-log-saving bound for a fixed positive Λ and β, so it cannot be substituted for the full Type II estimate of R27.

## 2. A complete true prime residual on one side (under Dirichlet GRH)

In this section replace the left cylinder's outside-group residual by the actual condition

\[
                         q=(z_*)/A\quad\text{is a prime}.           \tag{4}
\]

Keep the right residual a low cylinder as in R28; the left may also keep its original low cylinder, which is constant C_0(1) on (4) in the normal region considered below. The labels included in A and B are still actual W-rough pinned factors, and the right need not be prime. We assume the stronger asymmetric height condition, uniformly over the selected factors, for fixed c>0,

\[
                         A(dB)^2\le Z x^{-c}.                      \tag{5}
\]

Then with the original relative AP discrepancy on a_{m'} and Dirichlet GRH, the **actual** masked correlation with (4) obeys

\[
                           |S_{\rm one\ prime}|\ll_A (Z/Q)L^{-A}    \tag{6}
\]

for arbitrary fixed log accuracy (here the subscript A on the bound denotes the accuracy parameter, not the factor product). This includes one complete genuine macro primality constraint, unlike a purely local divisibility cylinder. It can also be combined with further fixed pinned prime slots by including them in A or B under (5).

**Full group part and its tail.** Let R denote the actual full group-prime part on the left. For a fixed 0<ρ<c/3, split at R=x^ρ. If R>x^ρ then R has a divisor R_0 composed of group primes, with x^ρ<R_0≤x^{ρ+o(1)}: multiply its factors until first crossing x^ρ, since each group prime is subpower. These R_0 are coprime to dAB on the real support; if a group prime divides d it cannot divide z, and group primes are below W. Ignore (4) and bound the original group/cylinder weights by their fixed log-power sup norms. In each fixed compatible base progression the R_0 pin gives at most O(Z/(M_0 R_0)) rows since (5) implies M_0 R_0≤Z x^{-c+ρ+o(1)}. Sum this over R_0. Rankin's inequality with δ=L^{-0.47} gives

\[
 \sum_{\substack{R_0>x^\rho\\P(R_0)\subset\mathcal P}}\frac1{R_0}
 \le x^{-\rho\delta}\prod_{p\in\mathcal P}(1-p^{-1+\delta})^{-1}
 \ll \exp(-\rho L^{0.53}) L^{C_2}.                                \tag{7}
\]

The product bound follows from p^δ≤e, the fixed group reciprocal masses and sum O(H). Thus the large-R deletion has arbitrary log saving relative to Z/M_0, uniformly in the actual factors and the unit v. No enumeration of large smooth products with an unpaid +1 rounding term is used.

**True prime AP on the retained R's.** For a fixed R≤x^ρ coprime to d we now impose z=A R q with q a genuine prime in the corresponding interval around Y=Z/(AR). By (5), Y≥x^{c−ρ} and q≫W. Hence z_*/A=q and R really is the complete group part, with every group-prime exponent retained. The prime q is forced by the B-divisibility and v mod d into one unit residue modulo dB: q≡−k/(AR) mod B and q≡v/(AR) mod d. These inverses exist by units and compatibility. In the B_0-cylinder, z must be a unit mod B_0 since q> all its prime factors and AR is coprime to B_0. Fix its unit class b modulo B_0; this gives a further unit AP condition on q, and the corresponding cylinder coefficient C_0(1) C_1(gcd(b+k,B_0)). This does not depend on A,B or R beyond the displayed unit hypotheses.

For a right group prime p, if p|R the hit on the right is impossible since p∤k; if p∤R,d, the right hit imposes q≡−k/(AR) mod p, a nonzero class. Because q is prime, the probability under the independent unit progression model is 1/(p−1), not 1/p. Right group prime squares have probability 1/φ(p²) (and an extra 1/p if already pinned). The right mark expansion and the H² Taylor error treatment of R28 work with these unit residue probabilities and this removal of primes dividing R or d. The total intensity is O(H), every imposed modulus after dB remains subpower, and the absolute harmonic pin mass is bounded by a log power. The left weight W_ℓ(R) and its parity depend only on this exact R and need no truncation.

Apply the individual GRH prime number theorem in AP to q, weighted by w(ARq): for every further compatible cylinder and mark pin modulus S=x^{o(1)} coprime to dB the main is its reciprocal Euler-totient factor times

\[
                     \frac1{AR\,\varphi(dB)}\int\frac{w(t)}{\log(t/(AR))}\,dt.          \tag{8}
\]

The error of one class is O(W_0 sqrt(Y) L^C) by the standard GRH explicit formula and partial summation. Relative to the unsigned scale Y/(φ(dB S)log Y) it is O(x^{-c'} L^C) for some c'>0, since (5) yields Y/(dB)^2≥x^{c−ρ} and S=x^{o(1)}. In particular this includes all group-square and Taylor error conditions: the additional p² and marked-prime products remain subpower. As in the earlier conditional CRT, the absolute sum of the reciprocal-totient pin weights is only a log power, so one pays the rounding/error of the whole expansion rather than the error of a fixed number of tuples. Taking the factorial truncation gap and the square exclusions against the same positive unit-model mass gives arbitrary log saving. Thus the weighted contribution for fixed A,B,R,v is

\[
 W_\ell(R)\varepsilon(R)\frac{\mathfrak D(k,d,R)}{AR\varphi(dB)}
       \int\frac{w(t)}{\log(t/(AR))}\,dt
 + O_{N}\left(\frac{Z}{AR\varphi(dB)}L^{-N}\right),                 \tag{9}
\]

for any fixed accuracy N. Here ε(R)=1 in the no-parity case and D includes the unit B_0-cylinder and right group positive or signed model. It is bounded by a fixed log power, and independent of A,B,v. The error incorporates the harmless log-power sup bounds on w and the left weights (or choose greater precision first). One can use the truncated model as D for this estimate; its truncation-order dependence is harmless for cancellation. Formula (9) keeps actual primality throughout the right-group error counts.

**Cancellation.** Sum errors over R, using ∑_{P(R)⊂P}1/R≤L^C, and over the factor labels as in R28. Since φ(dB)=φ(d)φ(B) and B is W-rough, B/φ(B)=1+O(L/W) uniformly. So one may replace φ(B) by B in the explicit main and errors, with arbitrary log savings and no change to the real rows. The unit v sum then cancels φ(d). The incompatible factor-pair correction in the explicit main is still negligible by the R28 argument: for a prime q'|B, q'≥W and q'∤Q, the m' AP restricted by q' has reciprocal mass O(L^C(1/(Qq')+1/U_0)); if it is an actual pinned prime on the left, its reciprocal mass is at most O(L/x^τ) in each fixed positive-power slot. Use the height margin Q≤U_0 x^{-c} and the fixed number of extra labels. This establishes the same negligible correction also when the labels include those additional slots. In (9) the remaining A-dependence beyond its reciprocal is just

\[
                          g(A,R)=\int\frac{w(t)}{\log(t/(AR))}\,dt.
\]

For fixed R and all other prime labels, A is proportional to m'. On its dyad g=O(Z/L) and its variation is O(Z/L²), since t/(AR)≥x^{c−ρ}/O(1). Uniform AP discrepancy on all subintervals and partial summation in m' therefore give the necessary Q^{-1} log saving for this factor as well. Finally sum the other harmonic masses and R's left mark weight, all bounded by log powers. Together with (7) and (9) this proves (6). The only analytic distribution theorem imported in this proof, apart from the explicit assumed AP discrepancy on the original α, is Dirichlet GRH prime distribution in an individual progression. In R28 we obtained that AP discrepancy for the actual prime/rough proxy under Dirichlet GRH when Q is below U_0^{1/2} by a power margin.

**Designated final-band slot.** The prime in (4) can additionally be restricted to a specified fixed positive-power interval I_q and multiplied by its original bounded-log-height Mellin phase q^{iσ}. In the GRH AP count the scalar cutoff becomes w(t)1_{t/(AR)∈I_q}(t/(AR))^{iσ}; its total variation on the t interval is still at most a fixed log power. Thus (9) holds with the corresponding integral g(A,R). As A varies on the m′ dyad the moving interval endpoints AR·inf I_q and AR·sup I_q are monotone. Leibniz' rule (or bounded variation of the moving cutoff) shows that the total variation in A is O((Z/L)L^{O(1)}): the smooth phase/log denominator has that variation, and the two endpoint terms cost at most O(Z/L)||w||∞ in total. The same uniform-subinterval AP cancellation applies. This pays an actual final ordinary-band prime slot, not just primality without its required band. Arbitrary oscillatory coefficients on that final prime are not covered by individual prime AP distribution; the original Mellin phases and interval conditions are covered.

## 3. Scope and height limitations

The two results treat different genuine restrictions. Section 1 allows actual macro-count restrictions **at both endpoints** within a fixed pin budget, without treating those counts as low congruence functions. Its loss is fixed-relative, not an arbitrary logarithmic saving. Section 2 pays **one complete prime residual** with arbitrary-log relative cancellation, but only if the opposite pinned product is sufficiently short that the individual prime AP has relative GRH precision. It does not impose primality on the right residual. If the right residual must also be a prime, the same fixed progression variable q must satisfy a second primality condition in a distinct affine form; the one-variable Dirichlet GRH estimate does not provide that correlation.

The actual full ordinary-slot product in #011 is on the scale of the original input. Pinning all its factors at both endpoints can make either the CRT modulus in (1) or the squared progression budget in (5) far larger than Z. Neither theorem licenses that step. In particular choosing a thin sub-band for a fixed count can buy an arbitrarily small fixed relative error, but does not prove that the full source weight consists of those thin-band rows. No full masked Type II estimate, polynomial second-neighbor roughness, or twin-prime infinitude is claimed.
