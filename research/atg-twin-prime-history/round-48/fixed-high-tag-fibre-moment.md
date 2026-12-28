# Fixed high-tag graph contraction from actual root collisions

R48/R49. This proves an actual high-prime-tag physical graph moment bound for a **fixed** prime q and its row-factor residue fibre. It uses the exact fixed-shift tag relation of high-prime-tag-residue-cayley.md, but not the fully mixed Cayley model, and does not use a rank-to-alpha inference. The main new input is counting repeated affine roots on the real marked path: each repetition determines the next numerical dilation value, and the original symmetrized physical graph has a uniform atom bound for that value. The bound works for raw or signed pattern families satisfying the original absolute row bounds. It is not a relative 1/q estimate or a summation over all high-prime tags.

## 1. Actual setting and the fibre operator

Use the original companion physical marked space and patterns (§02, fixed J and ell, original growing small/big group lists), or a version with the same exact rules and absolute row/column bound C_0. Let M_0=J+ell be the active-list length. A forward edge from physical integer z to z'=z+kD has shared product D_R, free product D_C and D=D_R D_C. The free labels are banned from **both** active endpoint lists; within each group lists are distinct and the same source/target symmetrizations are used. Pattern t_g=ell+c_g is the number of unshared slots; c_g<=m_probe fixed. We assume M_0 sufficiently large that ell<=t_g<=M_0-ell. All actual group/mark/damping factors are those of the physical graph, and K_nu may be complex.

Fix a prime q>=5 distinct from the group primes, with q>=x^rho for fixed rho>0 and q not dividing k. Let X be the physical starting position dyad, X polynomial in x. Assume

    q <= X x^(-c),
    N |k| D_max = o(q),                                         (1)

with fixed c>0, moment length N=2R, and D_max the true maximum edge product. The first condition is for the complete root residue at q; the second prevents wraparound of affine path roots. Also require the original group-CRT root replacement bounds: total active modulus and number of Bonferroni terms are exp(o(log x)), N log C_0=o(log x), and the elementary absolute row bound C_0 used uniformly in the physical/Haar model. For the original growing groups and fixed J, R=L^0.52 with L=log x works: log D_max=O_J((log L)L^d), active-path modulus log O_J(N (log L) L^d)=o(L) since d<0.47. These assumptions permit k of fixed-power size as long as (1) holds; no ideal signed comparison theorem at a new power shift is invoked here.

The local high-tag condition (on its actual unit sector) is

    b = a (z+3 delta)/z,      z'=z+delta mod q,
    delta=kD,
    z(z+delta)(z+3delta) != 0 mod q,                            (2)

for row-factor residues a=m', b=m in F_q^*. Enrich each physical state by this finite a-coordinate, with ordinary counting measure on F_q^*, and let an actual edge carry the partial permutation (2). This is precisely the finite high-tag incidence of R47 at a fixed real displacement, not the Cayley average over free residues.

For clarity about the arithmetic interpretation, on a compatible lifted determinant cylinder with stripped w=m'h, w'=mh', w'-w=k D_C, m'-m=2ek, the homogeneous neighbor is N_C^{hom}=mn+2D_C=2eh+3D_C. Its physical multiple is

    D_R N_C^{hom}=[3 a z'-(2a+b)z]/(ka).

With a,b units and q coprime kD_R, equation (2) is exactly q dividing this homogeneous neighbor together with the stated unit-position conditions. On the **raw** pattern D_C=1 this is the literal true N2=mn+2. On nonraw patterns it is not the literal mn+2. In assigning this residue incidence to an abstract comparison edge, an integer reconstructed neighbor is asserted only where the actual determinant integrality also holds; the residue map itself is well-defined without it. If q>6U with raw m,m' in [U,2U], the actual tagged raw unit-sector conditions follow as in R47. No whole hard rough predicate or all-factor class condition is implicitly added to (2).

Apply the unitary multiplicative Fourier transform on a. The fibre operator decomposes into scalar physical mark operators A_chi, chi mod q multiplicative, with the original edge weights multiplied (in one Fourier convention) by

    1_(z(z+delta)(z+3delta)!=0)
             chi((z+3delta)/z)

on a forward edge. The adjoint is the actual reverse edge with conjugate phase and shifted base point; it is not obtained merely by changing the sign of delta in the forward formula. Any additional bounded modulus-one phase in D independent of the q root may be retained. We begin with nonprincipal chi.

## 2. The original symmetrizations give a numerical displacement atom

Put

    A_omit = product_g binom(M_0,ell).

For each physical source state and each **specified numerical value D=t**, the total absolute row mass of edges with that D is bounded by C_0/A_omit, after increasing the fixed absolute row bound C_0 by the same fixed factors as in the original physical Schur lemma. The reverse statement holds for the actual adjoint.

Proof: for a fixed pattern, the shared labels in each group are exactly the intersection of the source active list with the prime divisor set of the specified D. Indeed the shared labels are in D and the source list, while no free auxiliary prime of D is allowed in that active list. Shared labels are distinct; possible free repetitions cause no ambiguity. Thus the designated shared subset, if compatible, is uniquely prescribed. Under the independent uniform source symmetrization its probability is

    product_g binom(M_0,t_g)^(-1) <= A_omit^(-1).

After fixing this subset, the total probability of independent free draws with the required numerical product is at most one. The summation over ordered target unshared lists with the normalized weight and damping is bounded by the identical target-extension factor of the ordinary physical absolute-row proof: for group g, maximize V_g^(-t_g)(y-M_0+t_g)_(t_g) times q_0^((y-M_0)/2), where q_0 is the fixed group damping, not the high tag prime. It is bounded uniformly in M_0 since t_g<=ell+m_probe. The source damping is at most one. The pattern coefficient is bounded by its sup. Sum the pattern suprema and these per-group constants as in the original C_0 bound. The target symmetrization does not raise the row mass. For the reverse operator interchange source and target and use the same symmetric joint state measure and free-label ban.

This proof works with compatible integer positions or with the original independent group-residue positions, with extra group divisors at a position or the exact-count projection. It also works for **raw alone**, where t_g=ell and no free labels are present. The conditioning is at a fixed actual source state before its designated shared subset is averaged; it does not pretend that numerical shifts along a path are independent.

For comparison, if one freezes both endpoint active lists in the raw pattern (and the usual group primes exceed the shift), their common shared set fixes the entire D. A scalar Weil estimate for a mixture of different D cannot be multiplied into such a single block. The atom bound above is used at successive choices along true paths instead.

## 3. Exact alternating holonomy and all character-power degeneracies

Expand a root diagonal of (A_chi A_chi*)^R over actual alternating edges. Let S be the location offset from the root just before an edge, and delta=kD for the corresponding forward displacement. A forward move increases S by delta and contributes the rational factor

    (z+S+3delta)/(z+S).

An adjoint move decreases S by delta and contributes

    (z+S-delta)/(z+S+2delta).

For a closed alternating word the base factors z+S at even vertices cancel cyclically. The remaining phase is chi of the rational function with one affine root contribution L per edge, in the numerator on forward edges and denominator on reverse edges:

    L_forward=S+3delta,
    L_reverse=S+2delta.

Equivalently on the segment between even vertex s and odd vertex t, the root is 3t-2s, for either orientation. For one forward/reverse pair at even position S0 with shifts a,b and roots r,s,

    r=S0+3a,    s=S0+a+2b,    S_next=S0+(r-s)/2.

Thus the 2R root coordinates and the 2R displacement coordinates are related by a triangular invertible rational linear map starting at S0=0. Root equalities are actual independent equalities of these linear coordinates; closing is the extra sum of numerator roots minus denominator roots equal to zero. Most importantly, each root is determined by the past location and the next displacement with coefficient 2 or 3, so specifying the root given the past specifies the next numerical D uniquely.

Let d_chi>1 be the order of chi. The rational function is a d_chi-th power up to scalar iff at every distinct root the difference of its forward and reverse multiplicities is divisible by d_chi. In particular **no singleton root is possible** in a degenerate word, even for order two (where two same-orientation occurrences are allowed). Thus at least N/2 of the roots repeat an earlier root. This does not assume that all degeneracies are immediate backtracking, that all roots have different values generically, or that d_chi grows with N. Under (1) congruent roots mod q are equal as integers, since the differences of all these bounded real offsets are o(q).

For every nondegenerate word the complete q-residue average of its phase and its original nonzero-domain indicator is O(N/sqrt q). One can reduce each distinct-root exponent modulo d_chi to a polynomial and apply the classical Weil multiplicative character sum bound in its distinct-root form (e.g. Lidl–Niederreiter, Finite Fields, Thm. 5.41). At least one exponent is not divisible by d_chi, so the polynomial is not a d_chi-th power; the number of distinct roots is <=N. The original edge-domain restrictions can exclude O(N) further residues, which costs O(N/q) in the normalized average. This is uniform in the character order. No primality distribution enters this finite-field calculation.

## 4. Degenerate paths paid by repeated-root displacement atoms

Count degenerate words in the **actual nonnegative absolute path measure** of the marked graph. Choose N/2 repeat positions among the N steps, and at each specify which earlier root (at most N alternatives) is repeated. Given the actual past, at a repeat step the affine root equality fixes one numerical next D. Section 2 therefore bounds the total absolute transition mass at that step by C_0/A_omit. At all other steps use C_0. This conditioning is done sequentially on the whole state/history, and hence does not require independent increments, independent group choices across edges, or a new ghost-birth rank theorem.

The total initial group-list mass in the independent group-residue model is <=1, as in the original marked root average. We may drop integer closure and any other restrictions for the absolute degenerate upper. The sum of degenerate path mass is consequently at most

    C_0^N 2^N (N/A_omit)^(N/2).                                (3)

This treats all small-order powers as above. It is generally stronger than trying to solve rational-root relations via a scalar independent averaged shift law. For the original many-group geometry, C_0 is a fixed log power with exponent independent of fixed J; the number of groups is >=c log L. Taking J sufficiently large after the fixed desired saving makes A_omit >=L^A with arbitrarily large fixed A. Since N=O(L^0.52), (3) is <=L^(-D N) for arbitrary prescribed fixed D with this parameter choice.

For a fixed number of low-height groups and J=(log L)^a, N~(log L)^(a+2), C_0 a fixed power of log L, the same algebra provides a correspondingly arbitrary fixed power of log L if the omission exponent is sufficiently large. It is not by itself arbitrary powers of L. One may also consider J=L^a, a<1/2, N~J(log L)^2 in a fixed polylog group palette: the active modulus still has log O(N J log L)=o(L); if the absolute pattern mass is a fixed log-power (or smaller), the repeat exponent is (a(ell G-1)/2)N in log L up to lower-order terms. For fixed group count G this is a fixed budget, not an arbitrarily large one unless group count/ell and the other costs are chosen accordingly. No signed ideal-family contraction has been assumed for that redesign.

## 5. Root CRT with the extra prime and fixed-q marked moment

Average the physical root over the whole dyad I of length comparable to X. For each fixed actual label/path history, the group damping/active-divisibility factor is the exact function used by the original root replacement lemma. The extra local q phase from section 3 is a bounded function of the root residue mod q, independent of the group residue coordinates since q is not a group prime. It is important to take absolute root-replacement error relative to the **unsigned group path factor**, not relative to a possibly zero complex character mean.

One may rerun that lemma including this coordinate: first fix the active group congruence, of modulus x^o, then use its original finite Bonferroni truncations for residual damping. The positive gap bounds the error even after multiplying by the bounded q phase. On each retained term, CRT separates the group congruence and q residue; averaging the term times the local phase over the integer interval differs from its independent Haar mean by at most O(q/X) in normalized counting error (sum O(1) over each of the q residue classes). The number of retained terms and active modulus are x^o. By (1), q/X is power-small, so this error is power-small even relative to the compatible unsigned group factor, whose model lower size is exp(-o(log x)) in the source ranges. The Bonferroni gap is chosen smaller than every prescribed C_0^{-N} log-power moment accuracy as in the original proof. Summing over the true paths costs only C_0^N=x^o. No q-dependent prime coefficient or alphabet has been inserted into that group path weight.

Write u_z for the constant vector on all actual physical mark lists at z (as in the original root moment). The average

    (1/|I|) sum_(z in I) <u_z,(A_chi A_chi*)^R u_z>

is nonnegative. The actual compatible q root calculation on its path expansion, the nondegenerate estimate O(N/sqrt q) times C_0^N, (3), and the power-small CRT errors give

    (1/|I|) sum_(z in I) <u_z,(A_chi A_chi*)^R u_z>
           <= L^(-D N) = L^(-2DR)                             (4)

for any prescribed fixed D in the original growing-group parameter regime with J chosen as stated. The term N C_0^N/sqrt q is power-small, hence much smaller than L^(-D N) because N log L=o(log x); the same applies to the power CRT errors. This conclusion is uniform in each nonprincipal chi, including order two.

This is a true average marked-state moment on the **extended actual tag operator**. It does not follow from the scalar fourth-moment rank bound on the whole residue torus. It also does not require the original signed ideal-family bound for the nonprincipal sectors: the absolute row estimates and repeat atoms suffice. In particular one may restrict to the raw physical pattern for this fixed-q conclusion.

## 6. Fibre Parseval pairing, and locality for polynomial k

Let F(z,a),G(z,a) be actual source/target endpoint vectors split by the residue of their row factor (a=m' or m). They are mark independent as functions of the physical position and residue, with the same harmless phases, damping and smooth windows as appropriate. Assume the usual endpoint envelope and finite divisor moments, or use the high-moment clipping argument on their actual sum of absolute values. Unit residues only are retained. Use the unitary multiplicative Fourier transform on a:

    Fhat_chi(z)=(q-1)^(-1/2) sum_(a in F_q^*) F(z,a) bar chi(a),

and similarly G. Parseval gives exact squared physical norm sums, and pointwise

    sup_chi |Fhat_chi(z)| <= (q-1)^(-1/2) sum_a |F(z,a)|.        (5)

Let B_F bound the last sum uniformly on the actual support. The original localized spectral Holder argument applies with one useful detail: **partition the graph by z mod |k|**. It preserves each integer coset even if k has power height. Within each coset split the ordered site index into blocks of O(D_max) sites. Physical width may be |k|D_max, but the number of sites is D_max, and neighboring blocks for the second test have bounded overlap. No q-residue equidistribution in each individual coset is needed: the root bound (4) is global over the whole physical dyad.

For a block j, the matrix with entries <u_z,(A_chi A_chi*)^R u_w> is PSD and its largest eigenvalue is at most its trace d_j. Consequently the standard Holder/trace argument gives, after summing blocks and cosets by Holder,

    |<Fhat_chi,A_chi Ghat_chi>|
        <= C L^-D ||Ghat_chi|| ||Fhat_chi||^(1-1/R)
                    (X D_max B_F^2/(q-1))^(1/(2R)).              (6)

Indeed the trace sum over all blocks is exactly the single global root trace of (4); there is no factor equal to the number of cosets. This preserves the original locality factor even for polynomial k, when the direct physical interval width would have been too large. The complete q-residue CRT only needed the full interval X; a coset of k may itself be too short for complete q averaging, which is irrelevant to this order of the proof.

Sum (6) over all nonprincipal chi by Holder with exponents 2, 2R/(R-1), 2R. The incurred cardinality factor (q-1)^(1/(2R)) cancels **exactly** the factor supplied by (5). Thus

    sum_(chi nonprincipal)|<Fhat_chi,A_chi Ghat_chi>|
       <= C L^-D ||G||_fib ||F||_fib^(1-1/R)
                         (X D_max B_F^2)^(1/(2R)).              (7)

There is no disguised square-root q multiplicity. Given nominal endpoint bounds N_F,N_G with N_F>=sqrt X L^-C, use those upper bounds in (7). The remaining ratio (X D_max B_F^2/N_F^2)^(1/(2R)) is bounded in the usual source range (log D_max=o(R), pointwise envelope exp(O(sqrt L)) or the permitted clipping). Thus this is arbitrary log-saving times the genuine vector endpoint norm scales, for fixed q.

In the principal character sector no signed graph bound is needed for a sparse genuine factor fibre. If each position has one possible actual m residue (e.g. Rrough m above all ordinary/rough factor heights, even when the latter overlap internally), the normalized principal coefficient has squared norm exactly ||F||_fib^2/(q-1), and similarly G. More generally the number of actual possible m residues is at most the divisor count of the polynomial-height n_*, hence x^o(1). Pointwise Cauchy bounds that principal norm by x^o(1)/sqrt(q) times the full fibre norm; the ordinary absolute Schur bound makes the principal pairing power-small. If arbitrary nonsparse fibre tests are used instead, this simplification does not apply. An original signed graph residual can alternatively be used for the principal sector, paying the O(N/q) root-domain deletion in its global moment.

Consequently the **fixed-q actual high-tag pairing** admits an arbitrary log-saving bound at its genuine factor-vector norm scale on this sparse arithmetic support, even for the raw pattern alone. The near-disjoint carrier of R47 supplies a better such norm (with its true group normalization and polyloglog overlap cost), so it can be inserted into (7). This is a fixed-q estimate on the actual arithmetic fibre rather than a rank statement about an abstract q by q matrix. It is not a relative estimate at the natural much smaller incidence density 1/q.

## 7. True high tag scope and why summing q remains a separate problem

On the R45 hard cyclic class rough support, any false composite N2 has at least M_c=the cyclic prime modulus many prime factors, each >x^tau with tau=(1-xi)/M_c. Hence its largest prime is <=C x^(1-(M_c-1)tau)=C x^(xi+(1-xi)/M_c). In the range U above this exponent, a high prime tag q>6U on that support implies N2 is itself prime and q=N2~x. For the physical power-scale allocation the root position height X~x K_0 D_R, with K_0 a positive power, can indeed satisfy q<=X x^-c even for q~x, and polynomial k can remain below q by the no-wrap margin (1). This is why the long **global** q CRT margin and the coset-based locality in section 6 matter. At the old purely log-scale K_0 this particular margin is not available for q~x.

However one cannot sum (7) over all q~x: its arbitrary fixed log gain is still much weaker than the reciprocal q density, and the number of such prime q is polynomial. The result does not contain a q-independent direct-sum endpoint norm bound across those tags.

The private high-tag anchor observation gives a precise restricted direct-sum test. Fix e,k and actual source row factor a=m', physical z. A raw numerical anchor t=D_R compatible with that row has

    q=N_t=2ez/(a t)+3

if its true neighboring integer is itself the high prime. Distinct integer t<=x^o have disjoint high-prime supports by the R46 anchor identity; thus a fixed q permits at most one such anchor. At the target with b=m, a=b+2ek and z' given, the same source q is 2e(z'-kt)/(a t)+3, again fixing t if compatible. The direct fixed-q anchored row/column Schur gain is at most C_0/A_omit by selection of that one numerical anchor. But if every q-eligible endpoint is separately inserted as a mark-independent support, each actual exact-count position has at most A_omit potential numerical anchors for fixed e and a factor reading; its summed squared support norm can cost that same A_omit. Normalizing by the anchor count and then recovering the original pairing cancels the apparent gain. With e not fixed, a itself does not determine the source high tag: the neighbor depends also on the actual target factor.

One could instead fix e,n,k and tag both true neighboring primes q,q'; then q'-q=2 e k n, a known translation in the two tag indices, and each endpoint's own high tag can be evaluated from its actual anchor. This would align direct-sum indices, but such conditioning fixes the corresponding m,h relations inside a column and no longer has the freely separated endpoint tests of the original determinant correlation. A sum over the actual e,n columns and anchor-dependent tests, with its physical L2 normalization, has not been controlled. In particular it is not legitimate to use (7) with arbitrary q,E,N,anchor multipliers while retaining the original outer Cauchy norm.

Finally on comparison patterns D_C>1 the tag tested by (2) is homogeneous N_C^{hom}=mn+2D_C, not the literal neighbor. The hard rough/full-factor class condition on that integer is not carried by this residue fibre estimate. The actual tagged residual (raw plus comparison) can be bounded at fixed q with precisely the indicated homogeneous incidence, but its comparison terms and the sum over actual prime tags still require a joint arithmetic argument. The original natural 5-root Cauchy bound and near-disjoint norm improvement do not supply it automatically.

**Status.** We have an actual repeated-root path moment, including every small-order character power degeneracy, and a fixed-q high-tag pairing bound with no q factor from the multiplicative character sum. The full q sum, relative reciprocal tag density, true alpha high-dimensional projection, homogeneous/literal comparison transfer, and twin-prime conclusion remain unresolved.
