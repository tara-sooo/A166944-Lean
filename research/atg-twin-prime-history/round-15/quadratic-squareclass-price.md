# Square classes of the genuine double iterate, and its quadratic price

Paper observations on the same true D(q), F(q)=D(q) completely multiplicative, Gamma(q)=qD(q), on integers coprime to 6. There is no use of an artificial prime palette.

## 1. The exact finite-dimensional arithmetic criterion

Let V be the direct sum over primes q>3 of F_2 e_q, and let A e_q be the mod-2 prime exponent vector of D(q). The vector of Gamma^2(n) is (I+A)^2 v(n)=(I+A^2)v(n). Every nonterminal prime q has every actual prime factor of D(q) strictly below q: if D(q)=q+2 is composite, its least prime factor is at least 5, and the largest is at most (q+2)/5<q; the other sign is immediate. Terminal pairs are exactly the genuine twin endpoints, and A swaps the two basis vectors of each such pair.

Thus (I+A^2)e_q=0 on each terminal endpoint. For a nonterminal q the vector (I+A^2)e_q has coefficient 1 at q and no other nonterminal coefficient at any index >=q. Indeed a descendant below q either continues to decrease or swaps within a terminal pair; the latter cannot create a nonterminal index. Any nonempty linear combination of nonterminal columns has coefficient 1 at its largest nonterminal index. Therefore
```
ker(I+A^2) = span{e_q : q is a genuine twin endpoint}.
Gamma^2(n) square <=> every prime in the squarefree kernel of n is a genuine endpoint.
```
The same argument holds for Gamma^(2^h) with any fixed h>=1, using I+A^(2^h).

Under finite twins with endpoint set S, the number of squarefree n passing the test is at most 2^|S| on the whole positive line. On integers n coprime to 6 in the dyad (B/2,B] the unrestricted-squarefree-kernel count has exact asymptotic
```
#{n : Gamma^2(n) square}
 ~ (1-1/sqrt(2))*sqrt(B)/3 * prod_{q in S}(1+q^(-1/2)).
```
Indeed write n=d m^2 with d squarefree supported on S and (m,6)=1; the sum over d is finite. A positive supply of unboundedly many distinct **squarefree n** with Gamma^2(n) square would therefore exclude finite twins. The mere squares n=m^2 are not such a supply.

## 2. Exact multiplication tensor at an arbitrary unramified place

For the true a=Gamma^2(n)>0, take the fixed-Q two-dimensional etale algebra A_a=Q[z]/(z^2-a), keeping the labelled rational basis 1,z. Its multiplication tensor is in A_a^* tensor A_a^* tensor A_a, with one fixed physical site for each factor. At an odd local place l with a an l-adic unit put R=Z_(l) and A=R[z]/(z^2-a). This includes both the nonsplit and split cases.

There is an integral algebra isomorphism
```
A tensor_R A ~= A x A,       z_2 -> (z_1,-z_1).
```
The two ideals (z_2-z_1), (z_2+z_1) are comaximal since 2z_1 is a unit. The isomorphism and its inverse induce integral pointwise maps on both input duals and the output of the genuine multiplication tensor. Algebraically the multiplication of a product algebra is a disjoint direct sum, using its component labels at all three sites. Tensor-power additivity and the exact direct-sum rule therefore give
```
2 P_{l,lambda}(M_A) = P_{l,lambda}(M_A) + w log 2,
P_{l,lambda}(M_A)=w log 2,
```
where w is the width of the three-site placement. The identical argument over Q gives H(M_A)=w log 2 for every a!=0. Neither argument requires base extension to a splitting field. In particular the familiar ordinary multiplication tensor rank 3 of a quadratic field versus 2 of the split algebra is **not** an asymptotic geometric difference. The same integral equality is valid at every unramified unit place, even if the quadratic character there is -1.

A useful extension covers a genuine quadratic twist in any fixed finite number of physical sites. Suppose T_1 has integer grading b on each basis element at each site, and the total grading of every nonzero coefficient is even. Define T_a by multiplying each coefficient by a^(total grading/2). For a unit at a fixed place, this encompasses, for instance, the basis scaling by sqrt(a) in multiplication/trace/involution tensors when degrees and dual degrees are included. In the Nth tensor power separate each site's total word grading by its parity epsilon=0,1. There are at most 2^m sectors for m sites. In any sector, divide each basis word by the local unit a^(floor(total grading/2)); the remaining scalar is a^(sum epsilon/2), a unit on every nonzero sector. Thus the corresponding projected tensors of T_a and T_1 are integrally equivalent up to a unit. Projection monotonicity and reconstructing by a sum of at most 2^m sectors give a price difference bounded independently of N (the fixed soft-sum width times log 2^m); divide by N. The identical rational argument gives H equality. This shows explicitly why adding graded trace or internal automorphism legs is not automatically a way to distinguish split from inert units. No claim is made about arbitrary non-graded tensors or place-dependent nonlinear rational-point tests.

## 3. A legal common all-place parity readout, rather than a unit-character claim

Write the actual a_n=Gamma^2(n)=s_n^2 d_n with d_n squarefree positive. The single rational basis change z -> z/s_n gives the same quadratic algebra in normalized basis, not a place-dependent change. In that basis its trace-pairing divided by 2 is diag(1,d_n).

At two sites distance 1 take the direct sum of these actual trace pairings on all physical rows n in the chosen sample:
```
R_B = sum_n ( e_{n,0} tensor e_{n,0}
                    + d_n e_{n,1} tensor e_{n,1} ).
```
This is one integer tensor over Q, unchanged at every local place. It gives the exact pressure
```
exp P_{l,lambda}(R_B)
  = 2N - (1-l^(-lambda)) * #{n : l divides d_n}.
```
It thus measures actual odd valuations of Gamma^2(n) at every prime, including 2, rather than confusing quadratic nonsplitting of units with a local matrix rank drop. The normalization is permitted arithmetic data but uses the actual exponent parity; it does not derive that parity from a cheap fixed tensor on the unnormalized coefficient a_n. A square row is one with **no** mark at any place. The all-place marginal pressure readout does not lower-bound the mass of rows with no marks. In particular the exact first loss derivative at zero is (2N)^(-1) log l times the incidence count, and its sum is (2N)^(-1) sum_n log d_n, the ordinary squarefree height. The same row is retained; we have not used replacement samples at different places.

Alternatively, in the raw two-dimensional subspace spanned by I and multiplication by z, a rational rank-one contraction exists iff a is a square: its determinant is x^2-a y^2. This is an exact nonlinear existence test, not the linear generic/local rank of the containing tensor and not its asymptotic price.

## 4. Why unrestricted averaging of quadratic splits supplies no new square

For a fixed finite sample of actual primes q, the square classes of Gamma^2(q) of the nonterminal q are independent over F_2 by section 1. Terminal columns are trivial square classes. The compositum of these independent quadratic fields has the corresponding elementary-abelian Galois group; all its Frobenius sign vectors occur with equal density among unramified rational primes (equivalently quadratic characters and Dirichlet's theorem in a fixed modulus). Thus in the limit over the test primes l the signs (Gamma^2(q)/l) on nonterminal q are exactly distributed as independent Rademachers, and the terminal signs are all +1. This is a statement for each fixed finite sample, with no uniformity as the sample grows.

For a physical integer n the sign is the product of the signs on its prime factors with their actual multiplicities. Consequently averaging that sign over an unrestricted growing set of test primes after fixing all n returns precisely the square indicator from section 1. Higher joint moments similarly return the known equality of squareclasses; they do not force any new such equality. A comparison restricted to a quantitative finite set of test primes, exploiting a new actual bias or an independent rational-point supply, might differ; no such comparison is proved here.

**Status.** The global square criterion is exact; the canonical trace form is a common all-place parity-incidence readout. The unnormalized quadratic multiplication tensor and its fixed graded twists cannot distinguish split from nonsplit at unit places by their local pressure, even with multiple physical tensor legs. Neither this observation nor the true parity tensor supplies an unbounded number of new squarefree square rows or twin-prime endpoints.
