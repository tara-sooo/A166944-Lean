# Exact local values on a complete grid of four-prime histories

Paper calculation, 2026-12-28. The main point is that a shared row index can be handled **at the original five sites**, at every prime including 2. This also gives a limitation of the construction. Even the sum of the normalised local deficits over all finite places is bounded by ordinary determinantal divisors. We use the point maps, product and direct-sum rules of [Eto, Definition 5.12 and Lemma 5.14](https://arxiv.org/pdf/2612.39031#page=31). We use [Theorem 5.15](https://arxiv.org/pdf/2612.39031#page=33) only to interpret the resulting bound in the adelic comparison.

## 1. One axis with a shared central index

Let $V$ be any nonzero integral $s$ by $N$ matrix of rank $r$, with rows $V_i$. Put
$$
 X(V)=\sum_{i=1}^s e_i\otimes V_i\otimes V_i
$$
at $0,+1,-1$ on a straight line in the plane. Write $e_1',\ldots,e_r'$ for the nondecreasing $\ell$-adic orders of the nonzero Smith factors of the matrix $V$. For every finite-place functional at $\ell$ and parameter $\lambda>0$ we obtain
$$
 \boxed{\displaystyle P_{\ell,\lambda}(X(V))=
 2\log\sum_{j=1}^r \ell^{-\lambda e_j'}.} \tag{16}
$$
The geometric value is $2\log r$. Both the upper and lower maps below are rational and integral at $\ell$. The argument works for rectangular or singular matrices.

For the upper bound, take two copies of the matrix $V$, one from the centre to each endpoint. At the centre send $e_i\otimes e_j$ to $e_i$ when $i=j$ and zero otherwise. This gives $X(V)$. The two-site value of each original copy is $\log\sum_j\ell^{-\lambda e_j'}$ by Smith form and the direct-sum rule at distance 1. For the geometric value use rational changes of basis to retain $r$ coordinates. Contracting the centre on $r$ independent rows with coefficient 1 gives a nonsingular Gram matrix on those coordinates, between points at distance 2. This gives the reverse geometric bound. For preflats the same value follows by the moving-legs and EPR rules.

For the local lower bound it can fail to use a single scalar coefficient per row. Section 2 allows matrix coefficients while accounting for their auxiliary tensor exactly.

## 2. A lower map over the original field

Work over $\mathbb Z_{(\ell)}$. By reversible column operations at both endpoints, and dropping zero columns, we may write $V=UD$ with $D=\operatorname{diag}(\ell^{e_1'},\ldots,\ell^{e_r'})$ and $U$ an $s$ by $r$ matrix of full column rank modulo $\ell$. This follows by retaining the inverse **left** Smith transform in $U$. We do not apply a left basis change to the shared tags.

Reduce $U$ modulo $\ell$. If $U_j$ denotes its first $j$ columns, the polynomial
$$
 f_j(t_1,\ldots,t_s)=\det(U_j^{\mathsf T}\operatorname{diag}(t_i)U_j)
 =\sum_{|I|=j}\det((U_j)_I)^2\prod_{i\in I}t_i
$$
is nonzero. This is Cauchy–Binet, with distinct monomials and at least one nonzero coefficient, also in characteristic 2. We need all $f_j$ to be units at once. The following construction avoids assuming that a functional extends to a larger field.

Substitute $t_i=t^{2^{i-1}}$. Binary uniqueness keeps the monomials of each $f_j$ distinct. Let $f$ be the product of the resulting polynomials. The algebra
$$
 A=\mathbb F_\ell[t]/(1+tf(t))
$$
has positive finite dimension $d$, and every factor of $f$ is a unit there. Let $L_i$ be integral $d$ by $d$ lifts of the matrices for multiplication by $t^{2^{i-1}}$ on $A$. All we use about these particular lifts is their reduction.

Take the auxiliary tensor
$$
 Y_d=\sum_{\alpha,\beta=1}^d
 e_{\alpha,\beta}\otimes e_\alpha\otimes e_\beta
$$
at the same three sites. It is the product of two identity matrices of size $d$ on segments of length 1, so its value is $2\log d$. Contract the grouped central tag $(i,\alpha,\beta)$ of $X(V)\otimes Y_d$ against $(L_i)_{\alpha\beta}$. The outer matrix, at distance 2, is
$$
 M=(D\otimes I_d)K(D\otimes I_d),\qquad
 K=(U^{\mathsf T}\otimes I_d)\operatorname{diag}(L_i)(U\otimes I_d).
$$
Each leading $jd$ by $jd$ block of $K$ is invertible modulo $\ell$. It is the underlying linear map of an invertible $j$ by $j$ matrix over $A$, whose determinant is the unit $f_j$ after substitution.

Block elimination therefore gives $K=L C R$ with $L,R$ lower and upper block unitriangular and $C$ block diagonal with invertible blocks, all over $\mathbb Z_{(\ell)}$. Put $D_0=D\otimes I_d$. Because the orders are sorted, $D_0 L D_0^{-1}$ and $D_0^{-1}R D_0$ are invertible integral matrices at $\ell$. Also $C$ commutes with $D_0$. Thus $M$ has Smith orders $2e_j'$ each repeated $d$ times. Its two-site value at distance 2 is
$$
 2\log\left(d\sum_j\ell^{-\lambda e_j'}\right)
 \le P_{\ell,\lambda}(X(V))+2\log d .
$$
The auxiliary value cancels. This proves (16) using no change of valuation or limit of field extensions.

## 3. The square and the arithmetic data it sees

Choose $m$ horizontal and $m$ vertical rows as in [the disjoint selection](square.md#2-two-independent-sets-of-labels-with-disjoint-witnesses). Keeping the $m^2$ central tags of their complete grid in (11) gives
$$
 T_{\rm grid}=X(V)\otimes X(W)
$$
with horizontal and vertical axes, identifying the two central tags with the ordered quadruple. Each of $V,W$ is a binary monomial matrix whose rows are
$$
 (x_i^{D-j}y_i^j)_{0\le j\le D},\qquad
 x_i=b_i+2=g_i u_i,\quad y_i=c_i+2=g_i v_i,\quad (u_i,v_i)=1 .
$$
Both ranks are $m$. One may also construct this grid directly with any $D\ge m-1$, including $m-1$. Replacing $(x_i,y_i)$ by its primitive pair changes the integral tensor and the formula below sets $g_i=1$ in that version.

The geometric value is $4\log m$ and every local value is exactly the sum of the two expressions (16). In the full square (11) any such grid is a restriction at the centre when $D$ is unchanged. For a fixed functional the value on the grid is a lower bound for its value on the uncut tensor. We make no assertion that a general pattern of allowed pairs factors.

For $1\le k\le m$ let $d_k(V)$ be the positive gcd of the $k$ by $k$ minors, with $d_0=1$. Then
$$
 d_k(V)=\gcd_{|I|=k}
 \left[\prod_{i\in I}g_i^D
       \prod_{\substack{i<j\\i,j\in I}}|u_i v_j-v_i u_j|\right]. \tag{17}
$$
For fixed rows remove the row contents. Every homogeneous monomial minor is divisible in the polynomial ring by each two-row wedge. Indeed localising at the two first coordinates gives an alternating evaluation determinant in the slopes, with a factor of their difference. The primitive irreducible wedge is coprime to the inverted coordinates, so it divides before localisation. Distinct pairs give nonassociate prime factors in the integer polynomial ring. Their product divides every minor after evaluation.

For sharpness at any prime $\ell$, order the $k$ chosen rows and use as column $j$, $1\le j\le k$, the degree-$D$ form
$$
 \prod_{i<j}(u_iY-v_iX)\,Z_j^{D-j+1},
$$
where $Z_j=X$ or $Y$ is chosen to be a unit on the primitive point $(u_j,v_j)$ at $\ell$. These are integral combinations of columns. Their triangular evaluation has determinant with exactly the required valuation. By multilinearity this determinant is an integral combination of original minors. This proves (17) prime by prime, including primes dividing some denominators. The orders in (16) are $v_\ell(d_j/d_{j-1})$.

## 4. A sharp ceiling on the all-prime deficit

Write $H$ for the geometric value. For this one fixed five-site tensor let $B_{\ell,\lambda}$ be the local supremum from Eto's Theorem 5.15. All the relevant functionals have the value calculated above. Then
$$
 \boxed{\displaystyle
 \sup_{\lambda>0}\frac1\lambda\sum_\ell
 (H(T_{\rm grid})-B_{\ell,\lambda}(T_{\rm grid}))
 =\frac{2}{m}\log(d_m(V)d_m(W)).} \tag{18}
$$
Only primes dividing the two divisors contribute. On each axis Jensen's inequality bounds the normalised deficit by $2\log(\ell)\sum_j e_j'/m$. Differentiation at $\lambda=0$ gives equality in the limit. Thus one common $\lambda\downarrow0$ attains the supremum in the limit for the whole sum.

In particular, using the Euclidean norm on entries,
$$
 \log\|T_{\rm grid}\|_2\ \ge\
 \log m+\frac{2}{m}\log(d_m(V)d_m(W))
       +2(m-1)\log(1/(2\Delta)) \tag{19}
$$
when the log labels lie in one interval of length $\Delta\le1/2$. Indeed $\|X(V)\|_2^2=\sum_i\|V_i\|_2^4\ge m(\prod_i x_i^D)^{4/m}$. The right side of (17) at $k=m$ is
$$
 \left(\prod_i g_i^D u_i^{m-1}\right)\prod_{i<j}|z_i-z_j|
 \le \left(\prod_i x_i^D\right)(2\Delta)^{\binom m2}.
$$
Use $D\ge m-1$, $z_i\le1+1/Q$ and the mean value theorem. Apply this on both axes. Without a width bound the $\log m$ slack alone always follows from Hadamard's inequality for any nonzero maximal minor.

Thus for these grids the adelic comparison is already accounted for by the two matrix divisors. Close labels actually increase the proved slack in (19) for this monomial presentation. Tensor powers multiply both sides of the normalised comparison by the same factor. Neither optimising the scale nor taking powers of this grid gives a contradiction. This conclusion concerns the grid with factored tags. The full tensor with forbidden pairs retained in its support condition is a different object.

## 5. Why the auxiliary factor matters at 2

Use four reduced labels from the [capped twelve-root example](finite.md#2-a-separate-example-with-the-cap). On the horizontal axis take $(19081,19429),(19081,20899)$, and on the vertical axis $(21019,21061),(21019,21193)$. Work in degree 1. The respective orders at 2 are $(0,1)$ and $(0,2)$. Since the common first coordinate on each axis is odd, a reversible column change at 2 gives rows $(1,0),(1,h_0)$, where the respective gaps $h_0$ are 1470 and 132.

Contracting the centre with just two integral scalar weights $r,s$ gives a matrix with entries $r+s,h_0 s,h_0 s,h_0^2 s$ and determinant $rs h_0^2$. Preserving the desired determinant order forces both weights to be odd, making every entry even. There is no such scalar contraction with orders $(0,2v_2(h_0))$.

Instead take $L_1=I_2$, $L_2=A$ with
$$
 A=\begin{pmatrix}0&1\\1&1\end{pmatrix},\quad P=I_2+A,\quad U=A^{-1}.
$$
The resulting block matrix factors as
$$
 \begin{pmatrix}P&h_0A\\h_0A&h_0^2 A\end{pmatrix}
 =
 \begin{pmatrix}I&0\\h_0U&I\end{pmatrix}
 \begin{pmatrix}P&0\\0&h_0^2U\end{pmatrix}
 \begin{pmatrix}I&h_0U\\0&I\end{pmatrix}.
$$
[GridTwo.lean](GridTwo.lean) verifies this as an identity of actions on integer pairs, the inverse operations on the shears and unit blocks, the parity obstruction and the two gaps. [The exact test](check_grid.py) gives orders $(0,0,2,2)$ and $(0,0,4,4)$. It also checks (17) by all minors in 79 finite cases, including nonprimitive inputs. See [grid.json](grid.json). The general local argument and (18)–(19) are not formalised.
