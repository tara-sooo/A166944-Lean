# Closed-walk holonomy and a genuine fourth-trace saving on the real masked matrix

R30. This is a paper proof on the same actual pre-Fourier \(\alpha\)-side matrix of R29, with a stricter, explicitly stated extreme-unbalanced range. No change is made to the signed discrepancy sequence or to the smooth-slot allocation. The final exceptional-subspace projection estimate needed by Type II is still unproved.

## 1. Fixed range and the actual closed-walk equations

Use the exact adaptive allocation of R27, based on [OpenAI #011, §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), and the real matrix \(G_\Sigma=\sum_{d\asymp D}(W_dW_d^*-\operatorname{diag}(W_dW_d^*))\) of R29. Here \(W_d\) denotes the actual masked pre-Fourier allocation matrix. Throughout
\[
 UV\asymp x,\quad L=\log x,\quad V\ge x^{b_*},
 \quad 1\le D\le x^\theta,\quad \theta<b_*/300 .
\]
For a length-four walk assume the strict additional range
\[
             U\ge D^4 V^3 x^{\epsilon_0}                    \tag{1}
\]
for fixed \(\epsilon_0>0\). For length three the weaker \(U\ge D^3 V^2 x^{\epsilon_0}\) suffices. These are specific ranges, not all Type II dyads. Constants in log powers may depend on the fixed allocation constants and the walk length.

A nonzero off-diagonal edge from \(m_i\) to \(m_{i+1}\) of \(G_\Sigma\) has at least one actual witness \(e_i,n_i,d_i\) with
\[
 \begin{split}
 m_i n_i-1&=2 e_i h_i,\quad m_{i+1} n_i-1=2e_i h'_i,\\
 d_i&\asymp D,\quad d_i\mid m_i n_i+2,\ m_{i+1}n_i+2,\\
 m_{i+1}-m_i&=2 e_i k_i,\quad h'_i-h_i=k_i n_i,\quad
 k_i=d_i r_i\ne0,\quad |r_i|\ll L^{K+C_s+O(1)} .
 \end{split}
\]
The original actual smooth allocation has \(U/(D L^{K+C_s})\ll e_i\ll U/(D L^K)\), and retains all its original labels. In particular if
\[
 H=VD L^{C_0},\qquad K_*=D L^{C_0}
\]
for a sufficiently large fixed \(C_0\), then \(VD L^{-C_0}\ll h_i,h'_i\ll H,\ 0<|k_i|\ll K_*\). The equations here hold for the genuine rows, not for independently resampled labels.

For a closed walk of \(j=3\) or \(4\) edges, \(m_{j+1}=m_1\). Since the leading products \(\prod_i m_i n_i\) are identical after cyclically shifting all \(m\)'s,
\[
 \left|\prod_i (m_i n_i-1)-\prod_i (m_{i+1}n_i-1)\right|
                         \ll_j (UV)^{j-1}.
\]
Yet the difference is divisible by \(2^j\prod_i e_i\), including all repeated prime factors in the \(e_i\). Under the stated strict range this divisor exceeds the bound, since \(U/(D^j V^{j-1})\) exceeds a fixed power of \(x\). Thus every such *actual* closed walk has the exact multiplicative holonomy
\[
                     \boxed{\prod_i h_i=\prod_i h'_i.}       \tag{2}
\]
This is not an assumption of graph girth, and it is stronger than the additive relation \(\sum_i e_i k_i=0\).

There is a second exact closure identity. Rewrite the edge as
\[
 h_i m_{i+1}-h'_i m_i=-k_i.
\]
Eliminating the \(m\)'s around the cycle and using (2) gives
\[
 \boxed{\quad\sum_{i=1}^j k_i
       \left(\prod_{a<i}h_a\right)
       \left(\prod_{a>i}h'_a\right)=0.\quad}                  \tag{3}
\]
All \(k_i\) are nonzero because the diagonal of the matrix was removed.

We count vertex tuples which admit such true witnesses; the witness data can be overcounted freely. Each entry has absolute value \(x^{o(1)}\): R29's cross-conductor uniqueness of \(n\) for a distinct \(m,m'\) applies under (1), and for fixed \(m,n\) the divisor choices and total allocation weights bound the entry by \(L^{O(1)}\tau(mn+2)\). Also each row has at most \(Vx^{o(1)}\) neighbors, since for each \(n\) the choices of \(d\mid mn+2\), \(e\mid(mn-1)/2\) are \(x^{o(1)}\) and each actual column has only log-power many \(m'\). The same facts hold in the three-edge range.

Repeated-index walks cost less even without (2): a four-walk with \(m_1=m_3\) or \(m_2=m_4\) (the backtracking patterns) has at most \(U V^2 x^{o(1)}\) choices. A repeated \(n\), repeated \(e\), repeated absolute \(|m_{i+1}-m_i|\), or two allocations with shared gcd \(>V\) also costs at most \(UV^{j-2}x^{o(1)}\). For this count choose a cyclic starting point so that both repeated positions occur among the first \(j-1\) edges. Later fixing \(n\) gives only divisor choices and a log-power column, fixing \(e>V\) forces the \(n\) residue uniquely, and fixing an absolute displacement fixes the next \(m\) up to sign. For the shared-gcd case first choose a divisor \(g>V\) of the earlier allocation (\(x^{o(1)}\) choices); at the later edge the condition \(mn\equiv1\bmod g\) determines at most one \(n\), and the remaining witnesses are again divisor choices. The inequalities use the actual edge support. These repeat counts are optional savings; the proof below also counts all these cycles with identities (2)–(3), so no claim of disjointness between cases is needed.

## 2. Exact factor matching table

By (2), for each prime match its occurrences in the left-hand product to occurrences in the right-hand product. Combining the matches gives some \(j\) by \(j\) table of positive integers \(a_{uv}\) satisfying
\[
                  h_u=\prod_v a_{uv},\qquad
                  h'_v=\prod_u a_{uv}.
\]
Such a table need not be unique; we count all possible tables, without assuming pairwise coprimality. Standard fixed-divisor moments count ordered fixed-length factor tuples of product at most \(T\) by \(O_j(T(1+\log T)^{j-1})\), with the version of length \(j-1\) if one slot is omitted. This follows, for example, by summing one factor at a time using the harmonic sum. This suffices for the overcount of all tables.

In (3) the exponent of \(a_{uv}\) in term \(i\) is precisely
\[
                     {\bf1}_{u<i}+{\bf1}_{v>i}.               \tag{4}
\]
It is constant in all terms exactly for the cyclic-next matching \(v=u+1\bmod j\); for \(u=j,v=1\) it is the constant zero. Call these \(j\) slots insensitive, and the other \(j(j-1)\) slots sensitive. For a sensitive slot the terms split into two nonempty consecutive cyclic groups according to the exponent; the groups may be a singleton and its complement. This classification follows directly from the two step functions (4).

Fix \(Y=x^\delta\), \(\delta=b_*/20\). We now count the two possibilities (a) all sensitive factors at most \(Y\); or (b) some sensitive factor exceeding \(Y\).

## 3. Nearly insensitive matching: actual small displacement recurrence

In case (a), put \(a_i=a_{i,i+1}\), using cyclic indices. Then \(h_i=s_i a_i,\ h'_i=t_i a_{i-1}\), with \(s_i,t_i\) products of sensitive factors. In particular \(\prod_i s_i=\prod_i t_i\). Put
\[
                          p_i=a_{i-1}m_i .
\]
The edge identity is
\[
                     s_i p_{i+1}-t_i p_i=-k_i.              \tag{5}
\]
These are again actual products. In the wholly insensitive case \(s_i=t_i=1\), they are precisely the original two-row lifted endpoints: \(p_{i+1}=p_i-k_i\). Thus this is a real surviving type of degeneracy, not a newly chosen independent factor configuration.

Count at most \(Y^{j(j-1)}\) choices of all sensitive factors, at most \(O_j((D L^{C_0})^{j-1})\) choices of the first \(j-1\) shifts, and \(O(xD L^{C_0})\) choices of the integer \(p_1\), since \(p_1\ll UH\). The recurrence (5) determines each further \(p_i\), rejecting noninteger or out-of-range values; the closing \(k_j\) is forced. All positions of a genuine tuple are positive at most \(O(xD L^{C_0})\). Each \(m_i\) is a divisor of \(p_i\), so the remaining choices are \(x^{o(1)}\) for fixed \(j\). This yields
\[
                  \#(\text{case a})\ll
                      xD^j Y^{j(j-1)} x^{o(1)} .             \tag{6}
\]

## 4. Large sensitive factor: one variable removed by closure

In case (b) choose one sensitive \(a_{uv}>Y\) (at most \(j(j-1)\) choices). Fix all the other factors and all the \(k_i\). By (4) the relation (3) is a polynomial in this factor of degree at most two. If it is not identically zero, there are at most two admissible positive integer solutions. The other factors in row \(u\) have product at most \(H/Y\); all other rows have product at most \(H\). The divisor-tuple bound in §2 therefore counts the fixed-factor choices by \((H^j/Y)L^{O_j(1)}\). There are at most \(O_j((D L^{C_0})^j)\) choices of the shifts \(k_i\).

Once these factors and shifts are fixed, \(n_i=(h'_i-h_i)/k_i\) is determined; reject inadmissible values. The initial \(m_1\) lies in one residue class modulo \(2h_1\), since \(m_1 n_1\equiv1\bmod 2h_1\) and \((n_1,2h_1)=1\) for a genuine tuple. Its number of choices in the dyad is at most \(1+U/(2h_1)\ll U/(VD)L^{C_0}\) in the stated range. The recurrence \(h_i m_{i+1}=h'_i m_i-k_i\) then determines the other \(m_i\). This is a count of actual vertex tuples, not of independent arbitrary walks. We obtain
\[
 \#(\text{case b, nonzero polynomial})\ll
                 U V^{j-1}D^{2j-1}Y^{-1} L^{O_j(1)}.        \tag{7}
\]

For \(j=3\) the polynomial cannot be identically zero: the two exponent groups have sizes one and two, and the coefficient of the single term is nonzero. This finishes the triangle count. For \(j=4\) an identically zero polynomial requires a two-plus-two split (a singleton coefficient cannot vanish). The cyclic groups in (4) then include a pair of consecutive nonwrapping edges \(i,i+1\). Dividing the two vanishing terms by their common nonzero factor in (3) gives the exact zero-translation relation
\[
                         k_i h'_{i+1}+k_{i+1}h_i=0 .         \tag{8}
\]
This is the only extra case needed for the fourth trace.

## 5. The two-edge zero-translation case is itself sparse

Write the two consecutive edges as \(m_1\to m_2\to m_3\), with shifts \(k_1,k_2\), for notational simplicity. By (8) the shifts have opposite signs. Write
\[
 k_1=A t,\quad k_2=-B t,\quad A,B>0,\quad (A,B)=1,\quad t\ne0.
\]
Equation (8) implies
\[
 h_1=A H_0,\quad h'_2=B H_0,\qquad
 h'_1=A(H_0+t n_1),\quad h_2=B(H_0+t n_2).
\]
Apply the original edge equations, not only the product relation:
\[
 \boxed{\quad P=H_0 m_2+t
         =m_1(H_0+t n_1)=m_3(H_0+t n_2).\quad}               \tag{9}
\]
For valid rows \(P>0,\ P\ll xD L^{C_0}\). Fix \(m_2,H_0,t\), where there are \(O(UH K_*)=xD^2 L^{O(1)}\) choices. Then both \(m_1,m_3\) are divisors of this same \(P\), for \(x^{o(1)}\) choices. We do not need to count the possible \(A,B\) or the witnesses; the triple of vertices is what is summed in the matrix trace. Thus all genuine triples admitting the zero-translation relation have at most \(xD^2 x^{o(1)}\) choices. There are at most \(V x^{o(1)}\) choices for a further adjacent \(m_4\), and the fourth edge can be ignored for an upper bound. Including all four choices of cyclic segment,
\[
 \#(\text{four-walks with zero segment})\ll
                                  x D^2 V\,x^{o(1)}.        \tag{10}
\]
This also works if \(m_1=m_3\); such backtracks were already separately bounded. In particular it does not assume the endpoints prime. For a separate possible stronger proxy range, if \(m_1\) were coprime to \(2e_2 h_2\), then the same zero-translation equality would give \(m_1\mid m_3\) and hence \(m_1=m_3\) on one dyad: expand the equation or reduce \(m_3 (m_1n_1-1)(m_2n_2-1)=m_1(m_2n_1-1)(m_3n_2-1)\) modulo \(m_1\). We do not use this extra coprimality, which is not supplied by the original rough proxy.

## 6. Genuine savings, and the improved positive exceptional rank

The natural bound from R29's operator norm and squared Hilbert-Schmidt norm for the \(j\)-edge aggregate scale is \(U V^{j-1}L^{O(1)}\). Divide (6), (7) and (10) by \(U V^{j-1}\asymp x V^{j-2}\). The respective relative upper bounds are
\[
 x^{o(1)}D^j Y^{j(j-1)}V^{-(j-2)},\qquad
 L^{O(1)}D^{2j-1}/Y,\qquad
 x^{o(1)}D^2/V\quad(j=4).
\]
With \(V\ge x^{b_*},\ \theta<b_*/300,\ \delta=b_*/20\), each is a negative fixed power of \(x\), for \(j=3,4\); all inequalities have fixed positive slack. The optional repeated-walk bounds also save a positive power. Since \(|(G_\Sigma)_{mm'}|\le x^{o(1)}\), the same savings apply (with a possibly smaller fixed \(c>0\)) to the weighted trace sums.

For \(j=3\) this proves only the absolute triangle-product sum bound \(\sum_{m_1,m_2,m_3}|(G_\Sigma)_{m_1m_2}(G_\Sigma)_{m_2m_3}(G_\Sigma)_{m_3m_1}|\ll U V^2 x^{-c}\). It does **not** bound the sum of absolute cubes of eigenvalues, since odd traces can have cancellation. The even fourth trace, however, is nonnegative and yields
\[
 \boxed{\quad\operatorname{Tr}(G_\Sigma^4)
                  \ll UV^3 x^{-c},\qquad
   \#\{\lambda(G_\Sigma)> V L^{-A}\}
                  \ll (U/V)x^{-c} L^{4A} .\quad}             \tag{11}
\]
The estimate holds under the four-edge extreme range (1) for every fixed \(A\), not in all dyads. Hermiticity is automatic from the actual matrix definition, regardless of signs of the allocation weights.

Keep the removal of residue constants from R29 §7: let \(H_\Sigma=\sum_d(I-C_d)G_{0,d}(I-C_d)=G_\Sigma-E_\Sigma\). The actual previously proved correction bounds are \(\|E_\Sigma\|\ll V L^{O(1)}\), \(\|E_\Sigma\|_{\rm F}\ll V\sqrt D L^{O(1)}\). Consequently
\[
 \|E_\Sigma\|_{S_4}^4\le\|E_\Sigma\|^2\|E_\Sigma\|_{\rm F}^2
                  \ll V^4D L^{O(1)}.
\]
Relative to \(UV^3\) this saves a power by (1). The triangle inequality for the Schatten four-norm transfers (11) to the same compressed common-conductor operator \(H_\Sigma\), with \(c\) decreased if necessary. Thus after the genuine GRH class-average removal of R29 its single positive exceptional space has the new power-small rank
\[
       \boxed{\quad \dim P_{\Sigma,+}\ll
                      (U/V)x^{-c} L^{4A}.\quad}              \tag{12}
\]
A small log-power loss can be absorbed into the fixed power saving.

The original Cauchy aggregate normalization remains unchanged. The actual sufficient condition is still that the true prime-discrepancy vector have \(\|P_{\Sigma,+}\alpha\|^2\ll U L^{-B}\) for appropriate fixed \(B\) after the allocation constants. The dimension is now smaller by a fixed power of \(x\) than in R29 in the stated dyads, using actual integer holonomy and the true factor witnesses. Dimension alone cannot prove a projection bound for this particular vector. No expander assumption or independence of actual prime Fourier coefficients has been used. In particular neither a full Type II estimate over all dyads nor twin-prime infinitude follows yet.

