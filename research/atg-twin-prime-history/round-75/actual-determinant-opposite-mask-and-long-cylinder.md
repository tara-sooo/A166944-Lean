# R75: direct opposite roughness on actual determinant edges

This is a partial edge-level result, not a separated character expansion of the sieve. It gives the full squared roughness density on sufficiently long actual determinant cylinders, even with the original group marks, damping, and parity sign. It also identifies a genuine lack of endpoint invariance. It does not apply to the full arbitrary ordinary residual coefficient in the original graph, nor to the short cylinder of the principal large-row unbalanced comparison of R74.

## 1. Exact roots before any graph stripping

Use the +1 extraction P=mn=2eh+1, N=P+2, and its second Cauchy endpoint P'=m'n=2eh'+1, N'=P'+2. The original determinant bijection is

    m'-m=2ek, h'-h=kn, z=m'h, z+k=mh',
    n=(2eh+1)/m

with k nonzero and |k|<=L^C for a fixed C. The positive m,m' are W-rough, W=exp(sqrt L), hence coprime to k. On a nonempty CRT cylinder gcd(m,m')|k, so gcd(m,m')=1. In particular the two literal divisibility conditions for z define one class modulo mm'.

Choose w_*=L^A with fixed A>C+3 (also at least the original fixed logrough cutoff). For any p in (w_*,W], the quantities m,m',k are units. Put t=m'/m in F_p. The actual N,N' are exactly

    N = (1-1/t)z/k+3,
    N'= (t-1)(z+k)/k+3.                              (1)

If t=1, both are 3, and the extra opposite roots are absent; equivalently p|e. Otherwise the forbidden roots in the physical z-coordinate are

    r_1=-3kt/(t-1),   r_2=-k(t+2)/(t-1),
    r_1-r_2=-2k.                                    (2)

They are DISTINCT, with a difference independent of the factor labels. Neither r_1=0 nor r_2=-k is possible. The other two possible collisions with the old group/ordinary roots 0,-k are

    r_2=0 iff m'+2m=0 mod p,
    r_1=-k iff 2m'+m=0 mod p.

Thus all exceptional primes in this block divide

    e (m'+2m)(2m'+m).

For positive variables of polynomial height its logarithm is O(L); the sum of reciprocals of its prime divisors above w_* is O(L/(w_* log w_*)). This bound includes the exact collision exceptions, not just the generic case of four distinct roots. At p<=w_*, use the actual affine forms in the free-cylinder parameter, rather than invert k. Fixed 2,3, and any fixed prescribed class can be dealt with there.

## 2. Long actual cylinder, including the original group weights

Let z range over a physical interval of length comparable to Z, in its actual class modulo mm'. Impose any fixed ordinary low pins D_1|h=z/m', D_2|h'=(z+k)/m, where D_i are supported on primes <=W OUTSIDE the original group family. Powers and a common divisor of the two pins are allowed whenever their CRT is compatible; a common prime-power divisor must divide k. Resolve any extra fixed class restrictions on the free parameter into their finitely many compatible classes and work on one. Thus the free integer variable ranges over an interval of length

    T asy Z/(mm' [D_1,D_2] C_0),

where C_0 is fixed up to a constant factor (one may use the exact combined CRT modulus if not coprime). Require the strict genuine long-cylinder margin T>=x^nu, nu>0 fixed. All divisibility conditions listed here are on the ACTUAL reconstructed h,h',e,n. Endpoints with incompatible pins contribute zero.

Additional deterministic exclusion of either or both old roots z=0,-k at any NON-group p<=W is allowed. This can retain an arbitrary finite low ordinary sieve pattern. The base indicator J_0 imposes these exclusions and both opposite roughness conditions up to w_*. Handle fixed exceptional small primes by the already fixed class; a base cylinder whose fixed residue violates a required condition is empty. At other unfixed p>=5 there are at most four forbidden residues (distinctness need not hold), so their survival product B_0 is at least L^-C1. If any pinned prime in (w_*,W] forces N=0 or N'=0, the new masked sum vanishes exactly; call such a pin incompatible with the extra block. In the rest of this theorem keep only compatible pinned cylinders. This compatibility cannot simply be dropped.

Write F=W_1(h)W_1(h') for the original positive marked group weight, as in #011 §04, and epsilon(h)=1 or the original group parity E(h); use the SAME choice on the two endpoints. Set

    U_0^epsilon=sum_(free interval) F epsilon(h)epsilon(h') J_0,
    U_1^epsilon=sum_(free interval) F epsilon(h)epsilon(h') J_0
                       1_(N,N' avoid every p in (w_*,W]),
    V_2=prod_(w_*<p<=W)(1-2/p)
                      asy (log w_*/log W)^2.

Then uniformly in the above compatible fixed data,

    U_1^epsilon=V_2 U_0^epsilon+
         O( (L/(w_* log w_*)+o_A(L^-A)) V_2 U_0^+),     (3)

where U_0^+ is the actual positive (epsilon=1) sum, and the inverse-log remainder in (3) can be made of any fixed order by the finite-polynomial estimates below. The displayed explicit L/(w_* logw_*) is not absorbed into that arbitrary-log error. In particular the positive case has the full factor V_2(1+o(1)), and

    U_0^+ asy T B_0 G_0,      L^-C2<=G_0<=L^C2,

with G_0 the exact ordinary independent group expectation described below. It is relative on the actual fixed long cylinders and on any nonnegative sum of compatible such cylinders with the same margin; no 1/d absolute sum has been used.

### Local product calculation

At an unpinned prime p>w_* outside the group family, first condition on the old exclusions. At a generic p not dividing the three factors in §1, the two new roots are disjoint from the old (at most two) roots. Their conditional avoidance probability is 1-2/(p-a_p), a_p<=2, which is (1-2/p)(1+O(1/p^2)). At exceptional p the conditional probability differs by a factor 1+O(1/p): the two new roots may be absent or overlap an old root. For a compatible fixed pin the probability is one. The product of all the omitted pinned factors changes V_2 by 1+O(L/(w_*logw_*)), since log(D_1D_2)=O(L) on a nonempty cylinder of the stated polynomial heights. Thus the total ordinary/local correction is 1+O(L/(w_*logw_*)); all these assertions include collisions and powers at the original pins. The old exclusions at p<=w_* stay exactly the same.

Every original group prime exceeds exp(L^.1) and is below exp(L^.4), hence exceeds w_* and |k| and is not in the ordinary pin modulus. The actual group states for z,z+k, before the new block, have probabilities 1/p,1/p,1-2/p for left, right, neither. This also holds for h,h' because m,m' are group-free. At generic p the new event is disjoint from the two active roots and has probability 1-2/p. Conditional on it, the total variation change in the three-state distribution is O(1/p^2). At exceptional p it is O(1/p). Therefore

    sum_(p in groups) TV_p
       << exp(-c L^.1) L^C,

by the reciprocal divisor bound of §1 with the much larger group-prime minimum (and the convergent square reciprocal sum). The unconditional avoidance factors for the group primes themselves also equal the corresponding part of V_2 up to a relative o(1) of this size.

In the independent group model let W_g(a)=q0^(a-1) a/V_g with q0=1/2, V_g as in #011. The product W_g(a)W_g(b), and that times the two squarefree parity signs, have uniformly bounded absolute value. The positive expectation is bounded below by a positive constant: exactly one left and one right mark, at two distinct primes, already has probability bounded below by a constant times V_g^2 (the remaining no-mark product is bounded below), and its weight is V_g^-2. Independence between disjoint groups gives a product G_0, bounded above and below by fixed log powers since there are O(H) groups. Coupling the two three-state distributions on each group bounds the change in each positive or signed expectation by a constant times the sum of its TV_p. Telescoping the product of expectations, and using the positive expectations as bounds on absolute signed expectations, proves that the signed conditional product changes by O(exp(-c' L^.1) G_0). This does not divide by a potentially tiny or zero signed parity mean. The old low-prime conditions are disjoint from the group states. This proves (3) in the independent local product, with the precise natural positive reference.

### Actual CRT, signed weights included

It remains to justify using this product calculation on the actual finite interval, not an independent model in place of it. Squareful occurrences at a group prime (p^2|z or p^2|z+k) may first be discarded at absolute cost

    << L^C ( T sum_(p in groups) 1/p^2 + exp(O(L^.4)) )
       = O_M(T L^-M)

for each fixed M, by the fixed cylinder's unit slopes, prime square divisibility, T>=x^nu, and the actual pointwise bound for W_1. This replaces Omega by omega for the parity sign with negligible error. The same deletion is harmless in the independent product by the analogous local bound.

Expand W_1(z)W_1(z+k) by choosing one actual left and one actual right mark in every group, with normalization prod_g V_g^-2. Coincident left/right primes in a group are impossible since p>|k|. For each mark tuple the remaining damping factors, with parity if required, have their exact real values in [-1,1]. At every unmarked prime combine all local factors, including old and new roughness indicators if present, as 1+Delta_p, where |Delta_p|<=2 and Delta_p is supported on at most four classes modulo p. The marked primes themselves are forced actual residue classes; their local compatibility with any new mask is evaluated exactly, not averaged away.

Truncate the product over unmarked primes to total degree J=ceil(CH^2) for fixed sufficiently large C. The real interpolation prod_p(1+t Delta_p), 0<=t<=1, has each factor of absolute value <=1. Taylor's integral remainder therefore bounds the pointwise signed truncation error by

    sum_(I of J+1 distinct primes) prod_(p in I) |Delta_p|.

This bound does not apply monotonicity of a positive sieve polynomial to a signed parity term. Each of these absolute terms has an exact nonnegative CRT count on the marked cylinder. In the independent product its total expectation is at most (C' H)^(J+1)/(J+1)!, since all relevant local root probabilities have reciprocal sum O(H). The bound holds uniformly after the mark pins; remaining primes are coprime to the additional mark moduli. On the actual cylinder the same main and rounding apply by CRT: each expanded modulus beyond the fixed cylinder is at most

    exp(O(H L^.4 + J sqrt L))=x^o(1).

The number of all mark tuples is at most exp(O(H L^.4)); the number of all polynomial/remainder terms including their root choices and absolute coefficient costs is exp(O(H L^.4+J sqrt L+J))=x^o(1). The weight normalization prod V_g^-2 is a fixed log power. Thus all lattice rounding errors together are x^o(1), not multiplied by the inverse free density. The harmonic total mass of all forced left/right mark tuples is at most 1 using prod_g V_g^-2 and the two sums 1/p in each group. This bounds the sum of the main remainder terms (with missing or forbidden tuples only decreasing it) by T (C'H)^(J+1)/(J+1)!. Both errors are O_M(T L^-M) for each fixed M. Since B_0,G_0,V_2 all have at most fixed log-power loss, the equality of actual sums with the local product holds to the precision in (3), positive or signed. This proves the theorem.

If desired, a family of ordinary low pins whose prime labels are drawn with their normalized reciprocal slot laws can discard the incompatible extra-pin possibilities at negligible harmonic cost uniformly for fixed m,m': each forbidden pin prime lies among the two cross-collision factors in §1. The sum of its reciprocals above w_* is O(L/(w_*log w_*)); the original geometric ordinary band weights V_Q,j are bounded away from zero and the multiplicity r0 per band is fixed. This is an ordinary harmonic assignment estimate. For arbitrary actual correlated residual coefficients it is NOT a proof that the same fraction of physical weighted rows is incompatible.

## 3. Exact endpoint non-invariance on genuine determinant rows

Even before any ideal graph replacement, (1) depends on the factor ratio m'/m, not just on z,z+k or their common group CRT. This is more than a formal dependence: there are genuine W-rough factor labels on the same physical z,z+k for which the extra mask differs.

Choose fixed 0<u<1/3, U=x^u, V~x/U, choose a positive k of order L^K0 with a suitable fixed constant so that m'-m in a fixed proportional subinterval of U gives e=(m'-m)/(2k) within [U L^(-K0-Cs),U L^-K0]. Take p in (w_*,W] (also large enough to be prime to 2k). Choose t_1 not 0 or 1 mod p and set z residue r_1(t_1) of (2), so the first determinant has N=0 mod p. Choose t_2 a unit not 1 for which neither opposite root at that same residue is forbidden. At most two t-values make the two affine-in-ratio conditions vanish there, so for large p such t_2 exists, distinct from t_1.

Choose three distinct ACTUAL primes m,m'_1,m'_2 in disjoint fixed subintervals of [U,2U] (the two later ones in the proportional-gap range), with m'_i=m mod 2k, and m'_i=t_i m mod p. The intervals may be chosen once with enough width; the reduced residue conditions follow from coprimality with 2kp. Dirichlet GRH gives positive prime counts in each by the strict subpower modulus versus sqrt U margin. For k, p as above all three primes are W-rough. Impose

    z=0 mod m'_1 m'_2, z=-k mod m, z=r_1(t_1) mod p.

This is a genuine CRT class. In a fixed proportional interval Z~x L^K0 (chosen so the resulting n_i are of order V and the e_i in their intended ranges) its free length is ~Z/(m m'_1 m'_2 p)=x^(1-3u+o(1)). Both (m'_i-m)/(2k) are positive integers and the determinant reverse reconstruction yields actual positive h_i=z/m'_i, the same h'=(z+k)/m, and positive integers n_i; the factor-height ranges hold. For the second reconstruction the entire additional block (w_*,W] can be retained: at every other prime of this block at most two classes in the free parameter are forbidden, none of the three real macro primes divides it, and the fixed p has neither forbidden root for t_2. The ordinary block lower sieve on this power-long CRT cylinder (or Bonferroni of degree H^2 and its x^o support) gives positive count. Thus on the SAME z,z+k the two legitimate determinant decompositions distinguish the whole extra mask. The group marks and group parity of the physical endpoints are the same, since the differing m'_i are all group-free.

This example does not prescribe the full ordinary macro coefficient c_r of #011, so it is not a counterexample within the fully marked A. It does refute an endpoint-invariant mask identity on the literal determinant space on which the graph correlation proof operates. Retaining more marks or the factor ratio itself would be necessary; summing the raw endpoint convolution first loses this information. In particular inserting a position-only roughness projection on the original graph cannot by itself implement the true opposite mask.

## 4. Precise range and remaining error

For m,m'~U=x^u and the original Z=x L^O(1), the fixed-label cylinder above is power-long only when

    2u + log([D_1,D_2])/L < 1

with a fixed margin. This complements the earlier short-fiber fixed-label graph geometry, but does not cover the main unbalanced replacement (1) of R74, in which alpha(m) tests the LARGE rough complement and u>1/2+kappa. Nor does it sum out the full macro ordinary slots at either endpoint. Those enter F_0,G_0 in §05 as actual residual coefficients c_r, not a low prime pattern with x^o expansion. Fixing their entire products can remove the remaining free cylinder. Leaving two independent genuine macro prime factors to satisfy the physical determinant relation is a simultaneous-prime problem, not one long progression of a single prime.

The statement (3) would give an ideal full squared density payoff at the local CRT-measure level, and its signed version preserves the positive normalization needed after Cauchy. But it is not an offdiagonal cancellation bound: the signed alpha(m)alpha(m') correlation must still be estimated with the actual macro coefficients and all factor labels. A generic graph norm for invariant endpoints cannot be applied to this new mask by §3. The result isolates the local survival and arithmetic rounding, including group q0-damping/parity, from precisely the remaining physical weighted signed comparison. No full-A true W-rough-neighbor lower, explicit exp(H^3) cutoff, or twin-prime supply follows.

Primary #011 at openai/math commit 0364b3e06d1c3b91010358658966a9ae79491f15: 04-weights.tex blob b65802358dc1d5fe9fe32e240f9ee19990b0b670 (wt:geometry, wt:definition); 05-type-ii.tex blob 49ee57b34c5a9e6c03f5d0b5675554d2e1bb58dd (ti:determinant-forward, ti:determinant-reverse, ti:group-identities, ti:endpoint-cores). External Dirichlet GRH of #384 is used only for the actual ordinary prime labels in §3; the long-cylinder local count uses elementary CRT. This is a paper-level proof.
