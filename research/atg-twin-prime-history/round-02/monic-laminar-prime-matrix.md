# One bounded-entry integral matrix for every true prime and all its nested relatives

This is a paper result about the genuine signed factor genealogy. It does not give a lower bound for twin pairs. The low-height conclusion for the whole prime population uses a *fixed finite* terminal set; a single finite tree can always be used with its own maximum terminal.

For each actual prime vertex v write e(v)=+1 for residue 1 modulo 6 and -1 for residue 5; D(v)=v-2e(v). The children of a nonterminal are the prime factors of D(v), with multiplicity. Each genuine twin pair supplies a terminal color i, center c_i=6k_i and endpoints c_i-1,c_i+1. Let d_v be the count of all terminal occurrences below v. The signed polynomial U from [the common recursion](complete-prime-polynomial-deformation.md) has U_v=2-product U_q over its children.

## A monic common line, with exact complex color counts

Specialize X_i=c_i-Z and put B_v(Z)=(-1)^{d_v}e(v)U_v. Terminals t now have B_t=Z-t; every actual internal node has

    B_v = product(child B_q) + 2(-1)^{d_v}e(v),
    deg B_v=d_v,    B_v monic,    B_v(0)=(-1)^{d_v}v.       (1)

Indeed the sign product over the children is e(D(v))=-e(v). If Z lies outside the union of the open radius-3 disks centered at all c_i (or merely the colors present in this tree), every terminal factor has modulus at least 2, and at every internal vertex its product then has modulus at least 4 before adding the constant of modulus 2. No zero of B_v lies there. More strongly, multiply every internal additive constant in (1) by the same real parameter between 0 and 1. The same argument holds throughout the homotopy, including on the boundary of each disk, since the centers have pairwise distance at least six. At parameter 0 the roots are the terminal endpoints. Thus the number of roots of B_v in disk i, with multiplicity, is **exactly** the actual leaf multiplicity of color i. At 2, B_v is congruent to (Z-1)^{d_v}, and B_v(1)=2 modulo 4 for any nonterminal (each child value there is even). In particular B_v(Z+1) is 2-Eisenstein.

## A single integer matrix, not a table of unrelated values

Order each node's children, then order the d=d_p leaves of a root p from left to right. Each occurrence v has a leaf interval I_v=[a_v,b_v]. On these d indices put the following integral matrix A, initially zero:

* A_{i,i} is the **actual** terminal prime at leaf i.
* A_{i,i+1}=1 for every i<d.
* For each internal node v set A_{b_v,a_v}=-2(-1)^{d_v}e(v).

All intervals of internal nodes are distinct: no internal node has exactly one child. Hence these last entries do not conflict. In the principal submatrix of I_v, concatenating its child blocks with the indicated superdiagonal joins gives an upper block triangular matrix until the last-to-first entry of v is added. The cofactor at the lower left of ZI-A[I_v,I_v] is 1: after deletion the remaining matrix is lower triangular with diagonal -1 and the cofactor sign removes this sign. Ancestors have no closure contained within this smaller principal block. Induction proves

    det(ZI-A[I_v,I_v])=B_v(Z),       det A[I_v,I_v]=v.     (2)

So one simultaneous same-coordinate matrix carries **every actual prime occurrence**, across all depths, exactly as a specified principal minor, with the parent's additive difference exactly ±2. It is not just an arbitrary encoding of the integers in scalar coefficients. There are at most d-1 internal nodes. If all terminal primes are ≤B,

    ||A||_F² ≤ d B²+5(d-1),   log||A||_F ≤ ½ log d+O_B(1).

Under the finite-terminal hypothesis d≍_B log p, so this integral carrier has archimedean logarithmic height at most ½ loglog p+O_B(1). Its dimension still grows; the minors are **not** all measurements of the two-site price of A. At q≠p the whole matrix is an integral unit, and at p its nonunit Smith factors consist of just one p.

There is a precise four-flag reading of (2). Let F_r be the span of the first r standard vectors and G_r the span of the last r. For any rational prime q≠p, A is invertible modulo q. In the single quartet F,G,AF,AG, q divides the principal minor for [a,b] exactly when

    A(F_b ∩ G_{d-a+1}) ∩ (F_{a-1}+G_{d-b}) ≠ 0        over F_q.

Neither the flags nor A have been reselected at the individual q. More incidences can be computed exactly: for an arbitrary interval I, det A[I,I] is the product of the prime labels at the maximal true tree subintervals contained in I. Those disjoint blocks cover I, and no lower closure in I crosses between blocks. A single interval therefore sees only a frontier antichain of labels. A simultaneous quantitative price for the shared four-flag configuration would be new input, not a consequence of each separate field incidence.

## A common integral operator, with all denominator places accounted for

Fix a nonterminal p and one of its *immediate* children q. The consecutive unit superdiagonal shows e_d,A e_d,...,A^{d-1}e_d is a unimodular cyclic basis (A^j e_d has first nonzero coordinate d-j with value 1). Thus the integral module for A is Z[Z]/B_p. By (1) and monicity the full determinant of B_q(A) is ±2^{d_q}; there are no discarded finite exceptional primes. Locally at 2 take β a root of B_p. Then π=β−1 is a uniformizer, Q₂(β) is totally ramified of degree d, and its integers are Z₂[π]: in the power basis the distinct fractional parts of the valuations of 1,π,...,π^{d-1} prevent cancellation of a denominator. Also B_q(β)=π^{d_q}+2R(β) with R integral and d_q<d. Its normalized uniformizer valuation is d_q. The quotient by its multiplication operator is the local module O/(π^{d_q}), killed by 2 and of F₂-dimension d_q. Consequently the **global integral Smith factors** are

    B_q(A):   1 with multiplicity d-d_q, 2 with multiplicity d_q.     (3)

These operators for all actual children commute, multiply to ±2I, and retain the same true evaluation: on the unique kernel line of A modulo the genuine p, B_q(A) acts by B_q(0)=(-1)^{d_q}q modulo p. One cannot add (3) as if every child had its own independent global prime place. The increasing height or dimension of a flag/compound operator used to read several different minors in (2) must also not be omitted.

For example the root 251 has children 11 and 23, and 23 has children 5 and 5. With this order the single matrix has rows (11,1,0), (0,5,1), (-2,2,5). The lower right determinant is 23, the full determinant 251; the two child operators have the global Smith forms respectively (1,1,2) and (1,2,2). See also [the simultaneous small-place saturation](SMALL-LATE-PRIME-PLACES.md). The signed matrix and its 2-adic operators supply a new input, not a strict adelic inequality on it.


## One normalized real operator for the actual all-prime weight

Let D₊ be the diagonal matrix of the upper terminal prime of each leaf, in the actual order, and R=A D₊⁻¹. Then det R=p/M(p), exactly the real positive quantity needed for the [all-prime weight](prime-envelope-chen-weight.md). For a nonterminal root p, at p the Smith valuations of R are (0,...,0,1). At each upper terminal u_i they are −1 with multiplicity f_i(p) and 0 otherwise: A is an integral unit there and only D₊⁻¹ contributes. All other finite places are units. The Frobenius norm squared is at most (1+5/49)d.

Even the inverse satisfies an absolute bound ||R⁻¹||_F²≪d independently of terminal sizes and tree depth. Here are the details. For i≤j the ordinary Hessenberg cofactor formula (expand successively along the intermediate unit superdiagonal) gives |(R⁻¹)_ij|=u_i det A[1:i−1] det A[j+1:d]/p, interpreting the empty determinants as 1. Dividing the leaves into the three consecutive intervals at these two cuts only unfolds nodes on at most two ancestor chains, changing a positive frontier product by factors D(v)/v≤1+2/v. A parent is at least 5q−2≥4q along any such chain, so the accumulated increase is bounded by an absolute constant. On the middle interval, the product of its maximal subtree values is at least (u_i−3)4^(j−i): v−1≥product_leaf(t−1) for every genuine subtree, and the terminal at i is at least u_i−2. The interval determinant formula above yields |(R⁻¹)_ij|≪4^(−(j−i)).

Within an internal interval [a,b], temporarily omit its own closure; call this child-block upper triangular matrix C. The identical upper estimate applies to C⁻¹ after normalization: expanding its root first simply starts at the product D(v) in place of v. Upon adding its single closure σ e_b e_a^T, the inverse acquires the correction −σ D(v)/v · (C⁻¹e_b)(e_a^T C⁻¹), by the determinant ratio or Sherman–Morrison. For i>j this has normalized absolute value ≪4^{−(b−i+j−a)} using the two upper estimates (the additional factor 1/u_a is harmless). In C⁻¹ a lower entry between different children vanishes; within one child it is just the corresponding inverse entry of that child. Thus each lower entry in the full R⁻¹ is the sum of the corrections over its common ancestor intervals. Their lengths strictly increase, so its squared absolute value is bounded by a constant times the sum of 4^{−2(b−i+j−a)} over these intervals (geometric comparison with the shortest interval). Each interval contributes O(1) to this double sum over i,j; there are at most d−1 internal intervals. The upper entries already sum to O(d) after squaring. This proves the assertion.

In particular both empirical real singular-value second moments, positive and negative, are bounded. This is not a claim that the determinant of R is bounded below by an inverse power of log p: an extensive number of mild real contractions remains possible. No places are dropped, no integer factor recovery is involved, and no common-price excess has been established.
