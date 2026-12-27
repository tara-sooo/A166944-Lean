# Exact finite-place prices and the ordinary absolute value

Paper calculation. We use [Eto, arXiv:2612.39031v1, Definition 5.12, Remark 5.13 and Lemma 5.14](https://arxiv.org/pdf/2612.39031#page=31) and the [adelic comparison, Theorem 5.15](https://arxiv.org/pdf/2612.39031#page=33). The field is $\mathbb Q$. All tensors here have two sites at distance 1. The ordinary real estimates below are determinant and Euclidean norm estimates. Applying the finite-place direct-sum rule at infinity would be invalid.

## 1. What a matrix measures

For an integral nonsingular $m\times m$ matrix $Z$, write its positive Smith factors as $s_1,\ldots,s_m$. At a finite prime $\ell$ and parameter $\lambda>0$ **every** local functional has the same value
$$
P_{\ell,\lambda}(Z)=\log\sum_{j=1}^m\ell^{-\lambda v_\ell(s_j)},\qquad
H(Z)=\log m. \tag{8}
$$
Indeed the integer row and column changes to Smith form and their inverses are integral point maps. The diagonal is a direct sum of scalar blocks on the two sites, of width 1. For the geometric value one may change basis over $\mathbb Q$. This also computes the local supremum $B_\ell$ in Eto's comparison, since the admissible functionals there are nonempty and agree on these matrices.

The local defect is nonnegative and
$$
\lim_{\lambda\downarrow0}\frac{H(Z)-P_{\ell,\lambda}(Z)}{\lambda}
=\frac{v_\ell(\det Z)\log\ell}{m}. \tag{9}
$$
Differentiate the finite sum in (8). Only primes dividing the determinant contribute. The sum of (9) is exactly $\log|\det Z|/m$ by the product formula. Eto's comparison bounds that sum by $\log\|Z\|_2$ with the Euclidean norm of the entries. For this format the determinant identity permits a sharper real estimate when the columns lie near one line.

At every positive scale the defect divided by $\lambda$ is at most the right side of (9), by the arithmetic-geometric mean inequality in (8). Tensor products add these defects. Thus taking tensor powers of this same matrix or optimizing the positive scale cannot exceed the normalized determinant budget. This statement concerns the stated two-site format only.

## 2. The two-dimensional area

For $z,w\in\Gamma_Q$ use $Z=[z\ w]$ from [the area calculation](area.md). If $\det Z\ne0$, [the local constraint](area.md#1-a-local-constraint-on-the-area) gives
$$
2\sum_{\ell=2,3}\lim_{\lambda\downarrow0}
 \frac{H(Z)-P_{\ell,\lambda}(Z)}{\lambda}
=\log\!\left(2^{v_2(\det Z)}3^{v_3(\det Z)}\right)
\ge\log(Q/12).
$$
For $z\in D_n$ and $w\in W_n$, at the real place change coordinates by $(x,y)\mapsto (x,\alpha x+\beta y)$. This multiplies area by $\beta=\log(19/7)$. A direct determinant estimate then gives $|\det Z|\le96Q$. Combining the places gives a bounded integer $12\det Z/Q$. The zero determinant is handled directly as integer 0. Two independent choices of $w$ recover the point, yielding the count bound.

The exact integer divisibility matters. The two inequalities on absolute values alone would leave many possible areas. The local computation here has an elementary determinant proof too. The ATG axioms make the result uniform over the permitted local functionals, but they do not themselves provide the independent directions.

## 3. A tensor determined by the prime window

For the distinct ratios in [the window](ratio-count.md#1-observable) take the direct sum
$$
T_n(X)=\bigoplus_{c/b\in\mathcal R_n(X)}
\begin{pmatrix}1&1\\ b&c\end{pmatrix}.
$$
Use one block per reduced fraction, even if there are many witnesses. For $N=N_n(X)>0$ the geometric value is $\log(2N)$. Each block reduces to $\operatorname{diag}(1,c-b)$ by subtracting the first column from the second and clearing the bottom left. In particular, even though the two columns each contain a unit, their difference is detected. Formula (8) gives
$$
e^{P_{\ell,\lambda}(T_n)}=N+\sum_{c/b\in\mathcal R_n(X)}
                   \ell^{-\lambda v_\ell(c-b)}. \tag{10}
$$
For $\ell=2,3$ the result lies in $[N,N(1+\ell^{-n\lambda})]$. At fixed $\lambda$, each of the two defects tends to $\log2$ as $n$ increases whenever $N>0$. Contact depth is recovered by the derivative at 0, not by treating a fixed-scale defect as linear in $n$.

Combining all finite places with the ordinary relative gaps gives the exact identity
$$
\frac1N\sum_{c/b}\log b
=
\frac1N\sum_{c/b}\log\frac b{c-b}
+
2\sum_{\ell\ {\rm prime}}\lim_{\lambda\downarrow0}
 \frac{H(T_n)-P_{\ell,\lambda}(T_n)}{\lambda}. \tag{11}
$$
The two terms on the right are each at least $\log Q$. In particular every block requires $b\ge Q^2$. Equation (11) does not include the gcd of the original neighbours. Including it in the determinant would charge a common factor unrelated to the reduced gap.

For $N=0$ define the count observable directly as $\log(1+N)=0$. For $N>0$ it differs from $H(T_n)$ by at most $\log2$. Thus [the exact growth exponent](ratio-count.md#2-counting-law) also holds for this geometric value with that empty-case convention. Formula (10) shows it holds at any fixed positive scale at 2 or 3 as well. This is a count of blocks, quite distinct from the bounded per-place defect.

## 4. Example

In $(2^{20},2^{21}]$ take $p=1206323$ and $q=1211723$. Then
$$
p+2=25\cdot73\cdot661,\qquad q+2=25\cdot19\cdot2551.
$$
The reduced products are $48253$ and $48469$. Their difference is $216=2^3 3^3$ and $216^2\le48253$. The common $25$ contributes two lower leaves 5. The two other factors on each side are upper primes. Thus the polynomial on the first root is $(1-2t/7)^2-2t^4/(49\cdot48253)$, with $48469$ replacing $48253$ on the second. For $j=1,2,3$ the traces are $2(2/7)^j$. At $j=4$ the first exceeds the second by
$$
\frac8{49}\left(\frac1{48253}-\frac1{48469}\right).
$$
[Pair216.lean](Pair216.lean) checks the histories and the powers of the explicit cleared matrices. The individual block has values $\log(1+2^{-3\lambda})$ and $\log(1+3^{-3\lambda})$ at the two places. The [finite census](replay.json) finds 22 distinct qualifying fractions for $n=3$ in this window. At scale 1 its total exponentiated prices are $24$ and $614/27$ respectively. Here the cap $B$ in (1) is much larger than the window. This tests the definitions and local calculations only.
