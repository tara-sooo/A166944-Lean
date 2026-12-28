# R46: homogeneous factor-count phase and private high tags for numerical dilation anchors

This complements the separate-anchor multiplicity calculation. It identifies a genuine algebraic simplification for the completely multiplicative phases introduced in R45, and a disjointness property for high prime tags of distinct anchors at a fixed physical position. Neither is a transfer estimate for the original fully weighted graph.

## 1. Remove the numerical shared product from a unit-valued phase

Use the lifted determinant variables of R27--R40. Let z,z' denote **physical** positions, with z=D_R w, z'=D_R w', z'-z=k D_R D_C. Fix the genuine positive row factors m,m', with m'-m=2ek, and the reconstructed stripped integer factors w=m'h, w'=mh'. Require the usual actual integrality on this cylinder. Then
\[
 m n=2eh+D_C,qquad N_C^{\rm hom}:=mn+2D_C=2eh+3D_C .
\]
The homogeneous neighbor specializes to the true shifted integer mn+2 on the raw term D_C=1. For comparison terms it is not mn+2; this distinction is essential.

At the physical level,
\[
 D_R N_C^{\rm hom}
     ={(m'-m)z\over k m'}+{3(z'-z)\over k}
     ={3m'z'-(2m'+m)z\over k m'}=:B(z,z';m,m',k).
                                                               \tag{1}
\]
This is a mark-independent cross-affine expression after m,m',k are fixed. It is a positive integer on the stated compatible actual cylinder; rational expressions elsewhere need not be interpreted as physical rows.

For any completely multiplicative unit-valued function f on positive integers (in particular \(f(n)=\zeta_d^{j\Omega(n)}\)) the identity is exact:
\[
 f(N_C^{\rm hom})=\overline{f(D_R)}\,f(B(z,z';m,m',k)).       \tag{2}
\]
The two endpoints have the analogous identities, with
\[
 B'=D_R(m'n+2D_C)=B+2e(z'/m-z/m').
\]
To use a fixed D_R in the old anchor construction was necessary for an arbitrary mask on N_C. For the **unit multiplicative phase**, (2) eliminates that particular numerical-anchor sum: the shared-label factor is the product of unit mark weights \(\overline{f(p)}\), a common local factor for the shared labels. In ideal comparisons that preserve the same shared labels this factor is literal. No assertion is made that inserting it, or the next cross argument, automatically satisfies all the original ideal-family or ghost constraints.

The residual f(B) depends on both actual row factors and both physical positions. It is not a product of independent endpoint functions. A fixed congruence test on B can be decomposed by finite additive Fourier on (1), with the fixed modulus costs paid as in R44. An arbitrary completely multiplicative f of B cannot be treated as having the same Fourier cost. Factoring a function of a *cross-affine* expression into one endpoint density is exactly the unproved part. Also note that the homogeneous comparison N_C^{hom} differs from the reconstructed literal shifted integer mn+2 when D_C>1. Formula (2) says nothing about the fully fixed hard rough gate on the latter; a homogeneous scale may be chosen for a proposed comparison only with this change acknowledged.

## 2. High prime supports of distinct raw anchor candidates are private

Fix one physical position z and compatible m',e. Consider all possible positive raw numerical shared products t in the exact-mark-count projection, with t|z, composed of the required label shapes. Assume the actual marked palette products have subpower height, t<=x^{o(1)}, uniformly in this family. On an admissible raw stripped cylinder with w=z/t=m'h its genuine neighboring integer is
\[
                     N_t={2e z\over m't}+3.                  \tag{3}
\]
For this statement only include anchors for which the division and reconstruction are actual integers and N_t lies in a fixed polynomial-height range comparable to x. The quantity A=2e z/m' is a fixed positive integer on this family. Then t N_t=A+3t exactly. In particular if t,t' are distinct, and a prime q>=x^rho for any fixed rho>0 divides both N_t and N_{t'}, then q divides 3(t-t'), impossible for sufficiently large x. Thus
\[
 \{q:q|N_t,\ q\ge x^\rho\}\cap
 \{q:q|N_{t'},\ q\ge x^\rho\}=\varnothing.                 \tag{4}
\]
The assumption on t is crucial: it is the true subpower mark product, not an arbitrary fixed-power simple divisor d. Repeated factors within N_t need not be excluded for (4). This is not an independence assumption or a uniform prime existence claim.

On the hard rough support N_t>x^rho with all prime factors >=x^rho, define the probability weight on its actual prime labels
\[
        a_t(q)={v_q(N_t)\log q\over \log N_t},\qquad
        \sum_q a_t(q)=1.
\]
Every such N_t has at most K=\lceil 2/\rho\rceil distinct factors for all large x. Let V be the linear map from admissible numerical anchors to the high-prime-labelled Euclidean space at this fixed position, with column \(\sum_q\sqrt{a_t(q)}e_q\). By (4),
\[
                            V^*V=I.                           \tag{5}
\]
The columns use the full actual prime factor data; no high label is chosen by a model. One can instead use columns \(a_t(q)\), then their squared norms lie in [1/K,1], and normalization costs at most \(\sqrt K\). In particular a single fixed high-prime pin at one endpoint admits **at most one numerical anchor** in this family (and possibly none), rather than the binomial total of all shared subsets.

The same congruence check for actual raw off-diagonal endpoints gives high supports disjoint between the two neighbors: N=2eh+3, N'=2eh'+3, N'-N=2ekn. A prime q>max(3,all prime factors of k) dividing both would divide e or n; e would force q|3, and n would force q|2 since N=mn+2. Thus both are impossible. This latter assertion uses the physical m,n,e relation and is not a claim that both endpoints share the same high tag. In particular, simply insisting on equality of a prime tag across a raw transition kills the desired transition.

## 3. What the two facts give, and what they do not give

For a fixed high tag q at a specified endpoint one can label at most one raw anchor numerically. The corresponding residue equation is t==-A/3 mod q, with t<q once x is large, so it specifies its integer value if that value is admissible. This can be checked using the physical q|N_t relation, not a free independent placement of q. A future tag-conditioned graph comparison may exploit this uniqueness without a full anchor multiplicity at that **one fixed tag**.

However (5) only re-encodes the anchor space isometrically: summing all tag columns preserves its dimension and squared norm. It does not on its own cancel the binomial multiplicity in a graph pairing. The map depends on the actual position and row factors; no current operator estimate commutes with these different maps. A true high tag pin also depends on the cross-affine expression, while original comparison endpoint vectors have restricted mark-independent inputs. Expanding over all actual tag values without a joint mean/orthogonality estimate may be worse than expanding over numerical anchors. The exact-count uniform graph norm cannot by itself give that missing sum.

Thus (2) isolates a mark-independent cross-affine multiplier for the finite factor-count phase with no anchor enumeration, and (4)--(5) provide a genuine private high-label constraint for the remaining hard rough and factor-count information. They identify possible arithmetic channels for a new comparison; they neither bypass the full weighted high-mixed problem nor prove twin-prime infinitude.
