# One actual polynomial line carrying both 2-adic Eisenstein and all private-prime jets

A short supplement to the lead's complete-prime-polynomial-deformation and common-prime-polynomial-jets.md. The latter used X_t=k_t Z for small complex roots at the true point 6, while the common 2-adic test used a separate affine line. Both properties can in fact be kept on **one** common actual affine line, along with the complete-prime relations.

For the terminal twin pair (6k−1,6k+1) choose positive odd A_k and odd B_k with

    7 A_k+B_k=6k,      (|B_k|+3)/A_k ≤ 4.

For k=1 take (A,B)=(1,−1); for k=2 take (3,−9). For k≥3 choose a nearest positive odd A to 6k/7 and B=6k−7A. Then A≥3, |B|≤7, giving the required bound. Restrict the actual multivariate common U_n(X) to X_k=A_k Z+B_k, calling the resulting integral polynomial V_n(Z). Specialization Z=7 is the true point for every leaf, thus V_n(7)=e(n)n for all n coprime six. It has full degree d_n=|Φ(n)| and its leading coefficient is the signed product of A_k for the terminal occurrences.

At every complex |Z|≥4 the two terminal magnitudes |1±(A_k Z+B_k)| are at least 2 by the displayed inequality. Every internal node's product has at least two factors with modulus≥2, so its complement to 2 has modulus≥2 as well. Hence every root α of every V_p is in |α|<4. Integer factors of V_p at the true point 7 have magnitude >3^(degree) for positive degree, giving irreducibility over Q as in the earlier true-prime argument (the content is 1 because any nonunit content must divide the actual prime p as well as the leading coefficient; every terminal A_k in a nonterminal p tree is smaller than p, and the analogous direct terminal statement is immediate).

At 2 both terminal polynomials are Z modulo 2 because A_k,B_k are odd. The constant of each terminal polynomial is even. Each nonterminal has at least two factors even at Z=0, so V_p(0)≡2 mod4. Its leading coefficient is odd and V_p mod2=Z^d. Thus **on this same line** every actual nonterminal V_p is Eisenstein at 2: every root has v_2(α)=1/d, in the rational-prime normalization.

The genuine private-prime low jet bound also holds on this line. Write J=ceil(log_3(d+1)), β_i=1/(7−α_i), and c=7/33. All β_i lie in the open disk with center c and radius 4/33, of relative radius 4/7, and |β_i|<1/3. In the series V_p(7+W)/V_p(7)=∏(1+β_i W), every Taylor coefficient is in (1/p)Z. If the coefficients through 17J were p-integral they would be integers, so the Newton power sums s_j would be integers through that order. For J≤j≤17J, |s_j|<d3^(−j)<1 would force s_j=0. But the polynomial Q(z)=(z/c)^J Σ_(l=0)^(16J)(−1)^l binom(J+l−1,l)((z−c)/c)^l is a linear combination of powers J..17J and has Re Q(z)>0 on the disk of the β_i. In fact Cauchy's estimate for (1+t)^(-J) on |t|=3/4 gives uniform tail×|1+t|^J bounded by (21/5)(44/7)^J(16/21)^(16J+1)<1 on |t|≤4/7. Hence Σ_i Q(β_i) cannot be zero. This contradiction proves a true coefficient pole in a common length-17J jet table.

Under finite twins let S be the one finite set of rational primes dividing 7 or any A_k. For every actual large prime p outside S, put m_p equal to the multiplicity of Z=7 in the reduction of V_p modulo p (necessarily 1≤m_p≤17J, and as before the p-unit leading factor ensures the exact Newton slopes). In every common splitting-field place over p, exactly m_p roots α of V_p satisfy v_p(7−α)=1/m_p and the others have valuation zero. All roots α of any other actual V_q (q≠p) satisfy v_p(7−α)=0, since their leading coefficient and their true evaluation are p-units. These are exact multiset identities, without requiring one labeling of roots to work at every place.

## A genuine common complementary input

On any finite actual family of nonterminal V_p keep **all roots** in a common splitting field and use the paired coordinates at the same root

    x=α/7,          y=1−x.

They are algebraic numbers with x+y=1. All complex embeddings have |x|<4/7 and |y|<11/7. Outside the fixed finite S each is integral, since α is a root of an integral polynomial with S-supported leading coefficient. At 2, for every p-root in the complete family, v_2(x)=1/d_p and v_2(y)=0. At each high private p outside S, the y-values have exactly m_p copies of valuation 1/m_p in that p-block and zero on all other roots of all actual prime polynomials; the corresponding marked x-values are units since x=1−y. This combines the real specialization, a simultaneous fixed-place degeneration, and the precise private-place degeneration in one and the same algebraic input. It is not a comparison of jets on unrelated affine lines.

The two-leg pencil with matrix [[x,x],[x,1]] has rank drop at x=0 and x=1 as its determinant is x(1−x), but this alone is limited by the matrix determinant and the fixed-S denominator costs (the leading pole matrix at x=∞ has rank two). An actual nonflattening pencil or simultaneous construction detecting these two different genuine local marks while cheaply transmitting the fixed S poles is the remaining goal. No assertion of positive adelic excess or twin infinitude is made here.
