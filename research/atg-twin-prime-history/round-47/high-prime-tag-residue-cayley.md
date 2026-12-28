# R47: the exact high-prime tag as a multiplicative Cayley incidence, and why a fixed determinant shift is different

The R46 homogeneous expression gives a new residue-level calculation for a high prime tag of the neighbor. The positive local incidence has a square-root mixing estimate, while treating the incidence as a Schur multiplier on an arbitrary already-weighted operator incurs a square-root loss. The actual fixed-shift graph is neither the fully mixed Cayley law nor an arbitrary all-residue kernel.

## 1. Actual local high-tag equation

Use the lifted R46 coordinates, with physical positions z,z', actual factors a=m', b=m, and fixed displacement z'-z=kD, D=D_R D_C. For the homogeneous comparison neighbor
\[
 D_R N_C^{\rm hom}=\frac{3az'-(2a+b)z}{ka}.
\]
Take a prime q>=5 not dividing kD_R ab. On unit physical positions, the high tag q|N_C^{hom} is exactly
\[
 3\,z'/z=2+b/a\pmod q.                                      \tag{1}
\]
For the raw term it is a tag of the true shifted integer. On a nonraw term it is only a tag of the homogeneous virtual neighbor; the literal mn+2 has another root, as already recorded.

In particular consider actual raw rows a,b in [U,2U] and q>6U, q>x^rho for fixed rho>0, with subpower mark product and k coprime q. If q|N2=2eh+3, then h,e are units modulo q, a,b are units by size, and z=D_R a h is a unit. The local equation would give z'=0 only if b+2a=0 modulo q, impossible because 0<b+2a<=6U<q. Thus every such actual high-tagged row is in the unit sector of (1). This covers only that subrange. Other q, and zero or nonunit positions, must not be included automatically.

## 2. An exact Cayley incidence on the two unit residues

Let G=F_q^* x F_q^*, of cardinality n=(q-1)^2, with source residue (a,z) and target (b,z'). Equation (1) has translation-invariant indicator
\[
 K(r,t)={\bf1}_{3t=2+r},\quad r=b/a,\quad t=z'/z.
\]
There are q-2 permitted steps (r≠0,-2), all with t a unit. The resulting Cayley incidence need not be symmetric, but its convolution is normal since G is abelian. The stochastic averaging matrix has eigenvalues
\[
 \lambda_{\chi,\eta}
 =\frac1{q-2}\sum_{r\ne0,-2}\chi(r)\eta((r+2)/3).
                                                               \tag{2}
\]
Conjugating both characters merely changes Fourier convention. By substituting r=-2v, this sum has absolute value equal to the Dirichlet Jacobi sum J(chi,eta) over F_q, with characters extended by zero at zero (including the principal character). The scalar factors chi(-2), eta(2/3) have unit absolute value. The Jacobi magnitudes are exactly:
- q-2 if both are principal;
- 1 if exactly one is principal or chi eta is principal with chi nonprincipal;
- sqrt(q) if chi, eta and chi eta are all nonprincipal.

For the last case, expanding Gauss sums gives J(chi,eta)=tau(chi)tau(eta)/tau(chi eta), and the nonprincipal Gauss magnitudes are sqrt(q). For the first two cases one sums characters directly (for reciprocal nontrivial characters use v/(1-v) ranging over F_q^* excluding -1). Thus no unproved prime-pair assertion enters this local Fourier computation.

For functions F,G on G and the standardized inner product with uniform probability counting measure, the true **abstract fully mixed residue incidence** obeys
\[
 \left| E_{g,r:\,K(r)=1} F(g)\overline{G(gr)}
            - (E F)\overline{(E G)}\right|
 \le {\sqrt q\over q-2}\,\|F-EF\|_2\|G-EG\|_2.                \tag{3}
\]
This is exact character orthogonality. For instance if two nonnegative indicator supports have densities alpha,beta, the relative mixing error in this abstract law is small once alpha beta >> 1/q, by (3). If the prime tag q lies between U and U^2 by power margins and the actual factor residue density is U/q times fixed inverse-log factors, the corresponding density scale is not inherently too sparse for (3). But the real graph law need not be the fully mixed one, nor have that residue density without proving it.

For squarefree s with each prime q satisfying the same unit and coprimality assumptions, the CRT incidence is the product of these matrices. Off the constant direction its largest normalized nontrivial eigenvalue is at most max_{q|s} sqrt(q)/(q-2). On the subspace nonprincipal at **every** q-component the product bound is \(\prod_{q|s}\sqrt{q}/(q-2)=s^{-1/2+o(1)}\) for high-prime fragments. The latter stronger bound does not apply to all functions with merely zero total mean. Both are finite residue statements.

## 3. A sharp warning for applying an existing graph norm by Fourier separation

Suppose one merely knows a uniform operator bound for arbitrary endpoint vectors and wishes to append the high-tag incidence by a Fourier multiplier. With normalized Fourier coefficients on G, the absolute sum is exactly
\[
 \|\widehat K\|_1
  ={(q-2)+(3(q-2))+(q-2)(q-3)\sqrt q\over(q-1)^2}
  ={(q-2)((q-3)\sqrt q+4)\over(q-1)^2}\asymp\sqrt q.        \tag{4}
\]
There are (q-2)(q-3) generic pairs of characters: choose nonprincipal chi and nonprincipal eta other than chi^{-1}. The remaining 3(q-2) nontrivial pairs have magnitude 1; the constant pair gives q-2.

This loss is not just a loose application of the triangle inequality for a general already-weighted operator. On the whole residue torus consider the Schur multiplication map T -> (K(g^{-1}h)T_{g,h}). Its operator-norm amplification is exactly (4). For the upper bound expand K into its unit-character components; each component conjugates T by diagonal unitaries. For the lower bound choose a convolution matrix T_{g,h}=A(g^{-1}h) with Fourier eigenvalues of unit absolute value aligned with the conjugate phases of the Fourier coefficients of K. Such a T has norm one. The constant-frequency eigenvalue of the new convolution (with kernel KA) is the sum of the absolute Fourier coefficients. Thus the supremum over arbitrary complex matrices is attained already in a circulant family. The construction is an abstract operator control, not a physical candidate counterexample.

Consequently the q^{-1/2} mixing in (3) cannot simply multiply a previously obtained generic graph operator bound: that operation is a Schur insertion, which may instead lose sqrt(q). The positive mixing interpretation requires a joint residue law or a special structure on the actual arithmetic kernel. For products over primes the generic loss is the corresponding product of (4).

## 4. The real fixed displacement is a partially defined bijection, not the Cayley average

If one fixes the actual displacement delta=kD modulo q, with delta nonzero, z'=z+delta. On the unit sector (1) reduces to
\[
 b=a(1+3\delta/z),\qquad z'=z+\delta.                       \tag{5}
\]
For each allowed source (a,z), this prescribes one target, and for each allowed target the inverse is unique. The excluded z residues are 0,-delta,-3delta. Hence the matrix of (5), with zeros outside its genuine domain, is a partial permutation with operator norm one, not the normalized Cayley mixing matrix. This local fact remains true if delta is from a small real set of subpower group products; replacing that set by uniform residues is an additional analytic claim.

There is a precise form of the candidate local representation: Fourier in a decomposes the maps (5) into operators
\[
 (T_{\delta,\chi}g)(z)
   ={\bf1}_{z(z+\delta)(z+3\delta)\ne0}
         \chi((z+3\delta)/z)g(z+\delta).
\]
A consecutive word of such forward maps has translation by S_j=sum_{i<=j} delta_i and character factor the rational function
\[
  \prod_{i=1}^j\frac{z+S_{i-1}+3\delta_i}{z+S_{i-1}},
\]
restricted to its actual nonzero domain. For an inverse word take the corresponding actual adjoint, not the forward formula with a sign substitution. A closed forward word means S_j=0 mod q, and the multiplicative character is the displayed rational product; whenever the rational function is not an order(chi)-th power, standard finite-field character-sum bounds give a square-root bound for its complete residue sum, with constant depending on the fixed word length. Complete power cancellations and the weighting/distribution of actual shifts must be analyzed separately. This is a potential way to use the true relative conductor and determinant history jointly. It is not asserted that taking high moments of the small set of actual shifts gives an operator-norm gap on the physical source.

The two extreme local pictures are now explicit: with a fully mixed residue incidence (3) there is useful square-root cancellation, but with one real determinant shift (5) there is a deterministic transport. A genuine proof must bridge them on the actual tagged arithmetic cohort. The result does not furnish a fixed-power signed comparison, a prime-pair lower bound, or twin-prime infinitude.
