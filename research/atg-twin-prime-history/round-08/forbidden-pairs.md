# Keeping the forbidden pairs in the square

Paper argument. The [exact formula for a grid](grid-price.md) requires a Cartesian product of horizontal and vertical choices. Here we drop that assumption. Two oppositely ordered families of polynomials give a simultaneous estimate for the original five sites. The arithmetic input for the last step is [Eto, Theorem 5.15, equations (8)–(9)](https://arxiv.org/pdf/2612.39031#page=33) over $\mathbb Q$. This result is used as stated in that reference.

## 1. An arbitrary pattern

Start with [the tensor (11)](square.md#1-definition-using-one-cluster) and retain any nonempty collection of its central tags. In particular one can keep **all** allowed tags, with the exclusions for shared primes and equal labels in force. On each axis $A=1,2$ number the occurring distinct labels $v_i/u_i$, $1\le i\le m_A$, in any order, separately for the two axes. They are reduced. Keep the original degree $D$, so $D\ge m_A-1$. A row $a$ of label $i$ has $(x_a,y_a)=(b+2,c+2)=g_a(u_i,v_i)$. On that axis put
$$
 K_a=g_a^{2D}\prod_{k\ne i}|u_k v_i-v_k u_i| .
$$
For a retained ordered pair $(a,a')$ let $E_{a,a'}$ denote the central tag. Use the same five sites for
$$
 S=\sum_{(a,a')} K_a K_{a'} E_{a,a'}\otimes
 e_{i(a)}\otimes e_{i(a)}\otimes e_{i(a')}\otimes e_{i(a')}.
$$
Write $T$ for the original array with these retained tags. We obtain
$$
 H(T)=H(S),\qquad P_{\ell,\lambda}(T)\ge P_{\ell,\lambda}(S) \tag{20}
$$
for every geometric functional over $\mathbb Q$ and every finite-place functional. The first assertion follows by the Vandermonde independence of the distinct primitive vectors on each axis. Map each to a different basis vector. Each row has its own nonzero scalar $g_a^D$ and a diagonal rational change on the central tags absorbs all scalar factors. Inclusions back into the original spaces give the reverse map. This preserves the entire incidence pattern.

## 2. Triangular polynomial maps

Fix one axis, $m=m_A$. Choose integral linear forms $L_j$ with $L_j(u_j,v_j)=1$ by Bézout. On the two opposite legs use as coordinate $j$ the coefficients in the degree-$D$ monomial basis of the forms
$$
 L_j(X,Y)^{D-j+1}\prod_{k<j}(u_kY-v_kX),
 \qquad
 L_j(X,Y)^{D-m+j}\prod_{k>j}(u_kY-v_kX),
 \quad 1\le j\le m .
$$
On input label $i$, the first output can be nonzero only at $j\le i$ and the second only at $j'\ge i$. At $j=j'=i$ their product has absolute value $K_a$. Correct the signs at the centre. These maps use only integers.

The off-diagonal terms are still present. To remove them, take the $N$th tensor power. At the centre restrict to words having given sums $s_1,s_2$ of input indices on the two axes. At each outside site project onto words with coordinate sum $s_A$ for its axis. On either axis surviving coordinates satisfy
$$
 j_t\le i_t\le j'_t\quad(1\le t\le N),\qquad
 \sum_t j_t=\sum_t i_t=\sum_t j'_t=s_A.
$$
Thus every coordinate is equal, as verified in [MatchedSums.isolate](MatchedSums.lean). The result is exactly the corresponding slice of $S^{\otimes N}$, including its coefficients. No pair has been added.

There are at most $(Nm_1+1)(Nm_2+1)$ slices. Their sum is obtained from their direct sum at the fixed five sites by integral addition maps at each site. By [Eto, Definition 5.12](https://arxiv.org/pdf/2612.39031#page=31), with $w$ the fixed width of the placement,
$$
 NP_{\ell,\lambda}(S)\le NP_{\ell,\lambda}(T)+
 w\log((Nm_1+1)(Nm_2+1)).
$$
Empty slices can be omitted. Divide by $N$ and let $N$ tend to infinity with the original array fixed to prove (20). The estimate is pointwise for every functional. No simultaneous choice of optimal maps across primes is needed.

## 3. The budget for a band of denominators

Fix the geometric functional supplied by the adelic comparison, and let $B_{\ell,\lambda}$ be the local supremum in that comparison. Equation (20) holds for each of the admitted local functionals, so
$$
 \frac1\lambda\sum_{\ell}(H(T)-B_{\ell,\lambda}(T))
 \le\frac1\lambda\sum_{\ell}(H(S)-B_{\ell,\lambda}(S))
 \le\log\|S\|_2
 =\frac12\log\sum_{(a,a')} K_a^2 K_{a'}^2 . \tag{21}
$$
The first comparison uses the same geometric functional and class of admissible local functionals on both tensors. Both tensors are integral, so these deficits are nonnegative. The last equality uses distinct central tags. This application of the comparison is conditional only on the cited general theorem, whose proof is outside this repository.

Now require that on each axis its reduced denominators $u_i$ lie in one interval $[U,2U)$, allowing different intervals on the two axes. Since $1<z_i=v_i/u_i\le1+1/Q$, for any row on that axis,
$$
 \frac{K_a}{x_a^{2D}}
 = u_i^{m_A-1-2D}\prod_{k\ne i} u_k|z_i-z_k|
 \le (2/Q)^{m_A-1}.
$$
We used $D\ge m_A-1$ and $u_i\ge1$. The coordinate of $T$ with all four outer exponents zero is $x_a^{2D} x_{a'}^{2D}$ at its tag. Summing squares in (21) gives, for **every** $\lambda>0$,
$$
 \boxed{\displaystyle
 \frac1\lambda\sum_{\ell}(H(T)-B_{\ell,\lambda}(T))
 \le \log\|T\|_2-(m_1+m_2-2)\log(Q/2).} \tag{22}
$$
No full grid of allowed pairs is needed for (22). The bound concerns this specific tensor and its Euclidean presentation. In (21) we already used the adelic comparison on $S$, so this is an obstruction to obtaining a contradiction by applying the same comparison to $T$ alone. An independent, stronger input for the incidence tensor $S$ could still be useful.

## 4. Does the band remove the twin-prime target?

No. Consider the existence test of [the square note, §4](square.md#4-consequences-for-the-conjecture), now restricting horizontal and vertical labels to independently chosen dyadic denominator bands before forming all allowed tags. In the finite-support case the same fixed-logarithm bound excludes distinct labels once $a$ is sufficiently large and $\Delta=h^{-a}$. In the infinite-support case for every fixed $a$ the [two-list construction](square.md#2-two-independent-sets-of-labels-with-disjoint-witnesses) gives two disjoint lists each longer than every fixed power of $h$ eventually. Since $u_i\le B^\tau$, there are at most $1+\lfloor\tau h\rfloor$ dyadic bands. Keep the largest band on each side. The two surviving lengths still exceed every fixed power, and all their cross pairs are present in the tensor with the two band restrictions. Thus even requiring arbitrarily large grids in that tensor gives the same infinitude criterion.

The band restriction is used only for the explicit saving in (22). Equation (21) holds without it. The conclusion does not rule out other tensors, other placements, or other uses of arithmetic comparison.

## 5. First scale

For the [twelve roots](finite.md#2-a-separate-example-with-the-cap), all 66 labels lie in a single denominator band, so $D=65$ and $m_1=m_2=66$. Of the $66^2$ potential ordered pairs only 2,970 survive. The [finite test](check_grid.py) evaluates the 8,712 entries of the two polynomial maps, checks both triangular conditions and the signed product up to absolute value, and checks $3^{65}K_a\le x_a^{130}$ for each row. The saving in (22) for this example is at least $130\log 3$. The asymptotic slicing and the adelic comparison are paper steps.
