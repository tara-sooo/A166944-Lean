# Common ±2 prime polynomials: irreducibility, a uniform genuine private-prime jet, and a high-contact Newton cut

Pure additive prime distribution, paper proofs. Use the lead's actual complete prime deformation, for every prime p>3:

- e(p)=±1 is its signed residue modulo six; F(p)=p−2e(p) pairs the two numbers around the same six-lattice center.
- On a twin pair (6k−1,6k+1), put U_(6k−1)=1−kZ, U_(6k+1)=1+kZ.
- At any other prime p, put U_p=2−∏_(q|F(p)) U_q^{v_q(F(p))}. Each factor q<p/2, because F(p) is composite and coprime to six.

Hence the polynomials are defined by well-founded recursion, are integral with constant term 1, and satisfy U_p(6)=e(p)p. Indeed the multiplicative sign e on numbers coprime six has e(F(p))=−e(p), giving the evaluation by induction. The constant term and recursion also show that the degree d_p is exactly the full terminal-leaf count. If finitely many twin pairs, all terminal integers k are bounded and d_p=O(log p), with constants depending on that fixed finite set (full tree estimates in global-prime-retraction.md). No claim that the finite-pair hypothesis is excluded below.

## 1. Simultaneous complex-root and rational-prime constraints

Every complex root of every U_p lies strictly inside |Z|<3. For |Z|≥3 each terminal polynomial has magnitude ≥2; at a nonterminal, there are at least two factors with multiplicity, so |2−∏ U_q|≥2²−2=2 inductively. This is a bound on every actual polynomial, not an assumed root distribution.

Consequently each U_p is irreducible in Q[Z]. Its constant term 1 makes it primitive. If nonconstant V∈Z[Z] divides U_p, all the roots of V are in |Z|<3, whence |V(6)|>3^(deg V)≥3, since the leading coefficient has absolute value ≥1. A product of two such factors contradicts |U_p(6)|=p prime. Distinct actual primes give pairwise nonassociate irreducible polynomials (the evaluation at 6 would otherwise have equal absolute prime values). In particular they are freely multiplicatively independent as elements of Q(Z)^×. That function-field multiplicative independence does not assert independence in the quotient by their *eligible-neighbor* relations: the relation here is additive U_p+∏U_q=2, not a multiplicative identity.

There is an exact global edge resultant. When q divides F(p), at every root of U_q the polynomial U_p has value exactly 2. Therefore, with the usual leading-coefficient convention, Res(U_q,U_p)=lc(U_q)^(d_p)·2^(d_q). Under finite twin pairs, all edge resultants are supported on the one fixed finite set consisting of 2 and primes dividing a terminal k (the leading coefficient recurses by multiplication up to sign). This is a common arithmetic constraint involving all actual edges, in addition to their integer values at 6. It does not hold for arbitrary nonincident pairs, nor does it assert that discriminants of all U_p have fixed finite prime support. For example the actual finite test U_163(Z)=Z³−Z²−3Z+1 has discriminant 148=4·37, so the discriminant is not confined to the primes of its leading coefficient and 2.

## 2. Uniform low-order private-prime jet witness — no place-specific input selection

Fix a true p>3 and write d=d_p. Let α_1,...,α_d be all roots with multiplicity, and put β_i=1/(6−α_i). Then β_i is in the open disk centered c=2/9 of radius 1/9: this is the image of |α|<3 under the indicated fractional linear transformation. In particular |β_i|<1/3. Define the one normalized Taylor polynomial

    J_p(V)=U_p(6+V)/U_p(6)=∏_(i=1)^d (1+β_i V)=Σ_(j=0)^d a_(pj) V^j.

Every a_(pj) is in (1/p)Z, a_(p0)=1. For j>d set the coefficient zero. Put J=ceil(log_3(d+1)) and Kjet=9J. **At least one a_(pj), 1≤j≤Kjet, has actual v_p(a_(pj))=−1.** Equivalently the root 6 of U_p modulo the actual prime p has multiplicity at most Kjet (if reduction has smaller degree it is still not the zero polynomial, since U_p(0)=1).

Proof. If all the designated coefficients were p-integral, they would all be rational integers. Newton's identities then show that all power sums s_j=Σ_i β_i^j for 1≤j≤Kjet are integers. For j≥J, |s_j|<d3^(−j)<1, so s_j=0 for J≤j≤9J. Consider the polynomial

    Q(z)=(z/c)^J Σ_(l=0)^(8J) (−1)^l binom(J+l−1,l) ((z−c)/c)^l.

It is a linear combination of z^j only for J≤j≤9J. It approximates 1 uniformly on the disk of the β_i. To check this explicitly, set t=(z−c)/c, |t|≤1/2. The analytic expansion of (1+t)^(-J) has Taylor coefficients bounded on the circle |t|=3/4 by 4^J(4/3)^l, by Cauchy. Thus the tail after 8J is at most 3·4^J(2/3)^(8J+1), and after multiplication by (1+t)^J the error is at most

    3·6^J(2/3)^(8J+1)<1     (J≥1).

In particular Re Q(β_i)>0 for every i. But Σ_i Q(β_i)=0 by the vanishing of all the indicated power sums, a contradiction. This proves the jet bound.

For actual p in [X,2X] under finite twins, the same fixed Kjet=9 ceil(log_3(C log(2X)+1)) works for all p. The complete table of these low-degree jets is shared at all places; at each private p its own row has at least one coefficient of valuation −1, and every other row is p-integral (its coefficients' denominators divide its own distinct prime). No prime-specific choice of a physical cell enters the tensor or the jet alphabet. This is a genuine local incidence witness, now with O(log log X) jet length rather than O(log X) degree. It gives a pole in a normalized row or a unit in the corresponding integral derivative row; it is not by itself a rank drop of an arbitrary flattening.

## 3. Common leading contact, actual arch closeness, and an A5 comparison that keeps the entire table

Within any actual set of prime polynomials with the same degree d, same signed leading coefficient a, and same first K coefficients after the leading coefficient, define the normalized reciprocal polynomials

    V_p(W)=a^(−1) W^d U_p(1/W),   V_p(0)=1.

Their roots in the original Z-coordinate have magnitude <3, and their power sums up to K agree by Newton identities. The signed leading coefficient determines e(p) because all real z=6 evaluations have the same sign as their leading coefficient. Fix one actual reference p_* in the set and R_p(W)=V_p(W)/V_*(W). This is analytic and nonvanishing for |W|<1/3, satisfies R_p(W)=1+O(W^(K+1)), and

    R_p(1/6)=p/p_*,
    |log R_p(W)| ≤ 2d(3r)^(K+1)/[(K+1)(1−3r)]       (|W|≤r<1/3).

The analytic logarithm used here has value 0 at W=0: use expansion of each factor 1−α_i W and cancel the first K power sums. In particular at W=1/6 one gets |log(p/p_*)|≤2d·2^(−K)/(K+1). Equality of the constant-end Taylor coefficients through degree K additionally gives actual 6^(K+1) congruence of e(p)p. These are precise simultaneous arch and finite-contact constraints. The known coefficient-type count alone is vastly larger than the inverse of this interval-width factor, so they do not contradict the PNT merely by pigeonholing.

Here is an actual **polynomial** A5 deformation of a common nonintersection tensor using these rational reciprocal functions. Choose fixed radii 1/6<r<R<1/3. Take any n×k table P=(p_(uv)) of distinct genuine primes from one such leading type, and assume its rank r0≥2. The labels are shared rows and columns, with two row-copy points (0,0),(1,0) and two column-copy points (0,h),(1,h). Use the integral tensor T_P with coefficient p_(uv) on their two independent equal-label constraints, exactly as in affine-cube-newton.md. Put B=log(nk), C=H(T_P)≥h log r0 by simultaneously exchanging both pairs of copies, taking midpoints by joint convexity, and reading the rank-r0 matrix.

For fixed data let R_p^{≤N}(W) denote Taylor truncation, and define the rational-coefficient polynomial

    Rtilde_p(W)=R_p^{≤N}(W)+(W/W0)^(N+1)(R_p(W0)−R_p^{≤N}(W0)),   W0=1/6.

For N>K it has the required order K+1 of contact at 0 and exactly recovers R_p(W0) at specialization. On |W|=r the error compared to R_p is O_{finite data,R}((r/R)^(N+1)): use Cauchy on radius R for both the omitted tail and the correction. Hence, with N chosen sufficiently large separately for this fixed finite table (before A5's tensor-power limit), use S(W) with entries p_* Rtilde_p(W), S(W0)=T_P, and a uniform archimedean Frobenius circle log bound

    M = log p_* + B/2 + E_R + ε,
    E_R=2d(3R)^(K+1)/[(K+1)(1−3R)],

for arbitrary ε>0. In particular E_R=o(1) for K≥C_R log d with sufficiently large C_R. No rational function is illegally passed as a polynomial deformation. The rational coefficients of S are allowed in A5; the actual specialized tensor is integral.

For a positive Gauss weight w on W, all coefficient matrices have the common nonzero constant matrix p_*·ones, and differences have valuation ≥(K+1)w. The Smith factors of the grouped vertical coefficient matrix have first valuation 0 and all further valuations at least (K+1)w, since the matrix modulo W^(K+1) is rank one (equivalently pivot on a unit; all remaining entries have that valuation bound). Let Rrank≤min(n,k) bound its Gauss-field rank. Prepare the four-point tensor using the two horizontal copy wires and that vertical matrix at x=0; the equality readouts at each endpoint are integral. Thus

    C_i=H_w(S) ≤ B+h log(1+(Rrank−1)e^(−(K+1)w/h)).

Choose Q=log(2(Rrank−1)/(r0−1))>0 and w=h Q/(K+1); Rrank≥r0 from specialization (nonzero minors stay nonzero as polynomials). Then

    (C−C_i)/w ≥ [(K+1)/Q]·[log(2r0/(r0+1))−B/h].

Apply the original [December 14 simultaneous comparison, Proposition A4 and Theorem A5](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex) with the empty original variable tuple, one deformation place infinity, one formal W specializing to W0, one Gauss weight w, one mass m_s=λ log(6r)/w, log radius log r. The radius inequality is equality. All finite places of the actual integer T_P remain in the sum. The effective arch budget is therefore

    Σ_ℓ E[C−P_(ℓ,λ)(T_P)]
       ≤ λ [log p_*+B/2+E_R+ε
          − log(6r)·(K+1)/Q·(log(2r0/(r0+1))−B/h)].          (∗)

This genuinely uses the common high-degree polynomial contact of the *same table* in separated geometry, not a subtraction of two independent upper bounds. With h/B→∞, rank r0=Rrank≥2 it saves a constant multiple of K in the logarithmic arch cost; for actual affine rank r0=2 with Rrank≤k the saving is of order K/log(2k). The rectangle is the same fixed placement at every place used by the comparison. The normalization by a reference private prime occurs only in the auxiliary analytic deformation; it is not a rational denominator in the actual compared tensor T_P. The exact Taylor correction and the valuation-ring maps ensure the stated use of A5 is legitimate.

There is still no proven lower bound for this rectangle's local C−P at its private ℓ. The true low-degree jet pole of §2 is in the diagonal normalized jet family, not a proof that the rectangle's prime-entry tensor loses that much price. In particular substituting a reciprocal jet rational function for T_P and simply discarding its polynomial denominator places or formal-variable poles would be invalid. The present saving is also only ≍K (or K/log k), while obtaining many distinct primes in a single exact K-contact type by the direct count incurs logarithmic loss of order K² log log X. Thus this valid common high-contact deformation and the new exact private-prime jet do not yet imply additive prime-pair infinitude. A new simultaneous price lower bound, or a stronger distribution of high-contact actual classes, is needed.
