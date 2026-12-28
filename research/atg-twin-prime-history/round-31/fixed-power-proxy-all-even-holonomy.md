# All fixed even holonomy moments with the redesigned smooth/rough support

R31 conditional extension of the R30 actual closed-walk calculation. This does not modify R30. The additional input is the compatible proxy redesign in [fixed-power-rough-proxy-redesign.md](../round-30/fixed-power-rough-proxy-redesign.md), and all claims below are restricted to its genuine support and to an extreme-unbalanced height range. The analytic approximation and GRH assertions of that note are separate inputs; the new cycle calculation only needs its stated cross-coprimality.

## 1. Inputs and fixed parameter order

Keep the original actual candidate from [#011 ordinary weights and allocation](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex). In the lower compact region of the redesign, \(\epsilon\le\gamma\le 1/3\), fix \(\sigma<\epsilon\), set \(R_{\rm rough}=x^\sigma\), and choose the ordinary-slot geometry after this choice with maximum prime exponent \(\eta_0<\sigma\). The group primes also lie below \(R_{\rm rough}\) for large \(x\). Both the true \(I_\gamma\) term and the new \(I_\sigma\)-supported reference proxy therefore have no prime factor in any actual \(e\) or \(h\) in any row:
\[
       (m_i,e_j h_j)=(m_i,e_j h'_j)=1.
                                                               \tag{1}
\]
All factors of each \(h\) are below \(R_{\rm rough}\), and all prime factors of every supported \(m\) are above it. This is an essential additional assumption; the old \(W=\exp(\sqrt L)\)-rough proxy does not imply (1).

Use the same actual common-conductor off-diagonal matrix \(G_\Sigma\) of R29, supported on these redesigned \(m\)-labels. Extend by zero elsewhere in the \(m\)-dyad. As in R29/R30 put \(UV\asymp x,\ V\ge x^{b_*},\ d\asymp D,\ L=\log x\). For any **fixed integer** \(k\ge3\), take parameters
\[
 \theta<b_*/(16k^2),\quad D\le x^\theta,\qquad
                  U\ge D^k V^{k-1}x^{\epsilon_0}              \tag{2}
\]
with fixed \(\epsilon_0>0\). These strong inequalities describe only a genuine extreme-unbalanced subrange (nonempty only when the lower exponent of \(V\) is sufficiently small relative to \(1/k\)). No growing-in-\(x\) moment order or estimate for all compact \(\gamma\) is asserted.

For a closed walk with \(k\) nonzero edges of this matrix, choose any actual witness for each edge as in R30:
\[
 \begin{split}
 m_i n_i-1=2e_i h_i,\qquad m_{i+1}n_i-1=2e_i h'_i,\qquad
 m_{i+1}-m_i=2e_i k_i,\\
 h'_i-h_i=k_i n_i,\quad k_i=d_i r_i\ne0,\quad |k_i|\ll D L^C,\quad
 VD L^{-C}\ll h_i,h'_i\ll VD L^C,\qquad m_{k+1}=m_1 .
 \end{split}
\]
Neither \(k_i\) nor \(e_i\) is assumed distinct. The cross-conductor common-\(n\) and degree arguments of R29 still apply here: \(|(G_\Sigma)_{m m'}|\le x^{o(1)}\) on every off-diagonal entry, and each row has at most \(Vx^{o(1)}\) neighbors. In particular the strict range in (2) implies the earlier \(U\gg D^2 V L^C\).

The same leading-product cancellation as R30 gives
\[
 \prod_{i=1}^k h_i=\prod_{i=1}^k h'_i,\qquad
 \sum_{i=1}^k k_i \left(\prod_{a<i}h_a\right)
                       \left(\prod_{a>i}h'_a\right)=0 .       \tag{3}
\]
Indeed the difference of the two original products of the \(m_i n_i-1\) is \(O_k((UV)^{k-1})\), divisible by \(2^k\prod_i e_i\); the latter exceeds the bound by (2). The second identity is obtained by eliminating the cyclic linear equations \(h_i m_{i+1}-h'_i m_i=-k_i\). All statements are exact and no independence of prime-factor labels is used.

## 2. The new structural fact: all proper translation degeneracies force a repeated vertex

For any proper consecutive segment of edges \(i,i+1,\ldots,j\), not the entire cycle, its zero-translation condition is
\[
 \sum_{t=i}^j k_t
        \left(\prod_{a=i}^{t-1}h_a\right)
        \left(\prod_{a=t+1}^j h'_a\right)=0.
\]
Eliminating the original edge equations just along that segment gives
\[
                m_{j+1}\prod_{a=i}^j h_a
                 =m_i\prod_{a=i}^j h'_a .                   \tag{4}
\]
By (1), \((m_i,\prod_{a=i}^j h_a)=1\), hence \(m_i\mid m_{j+1}\). Both integers are positive in the same half-open dyad \([U,2U)\), so they are equal. This proves that no proper zero-translation segment exists in a closed walk with pairwise distinct vertices. For a wrapping proper segment the same statement follows simply by rotating the cycle. No order or sign condition on the \(k_i\)'s is needed.

Now match prime-factor occurrences in the first identity of (3), to obtain a table of positive integers \(a_{uv}\) with
\[
                    h_u=\prod_v a_{uv},\qquad
                    h'_v=\prod_u a_{uv}.
\]
Existence follows prime by prime. Repeated primes are matched as multiplicities; the table need not be unique. In term \(i\) of the second equation of (3), the exponent of \(a_{uv}\) is
\[
                         {\bf1}_{u<i}+{\bf1}_{v>i}.
\]
This is constant across all terms exactly for the cyclic-next match \(v=u+1\pmod k\). In every other (sensitive) cell, its two distinct exponent values occur on two nonempty complementary consecutive cyclic groups. In fact the only change positions are \(u+1\) and \(v\) around the circle. Fix all other factors and all nonzero shifts \(k_i\). If the closure polynomial in a sensitive variable were identically zero, both exponent-group coefficient sums would vanish. Evaluating at the actual variable value leaves the corresponding two term-sub-sums of (3) equal to zero. At least one such proper group is an ordinary nonwrapping segment; factoring the common outside products out of its zero sum yields exactly the proper-segment zero-translation condition of (4). Therefore:

**For a true simple cycle with pairwise distinct \(m_i\)'s, the closure polynomial in every sensitive factor is nonidentically zero, at every fixed moment length \(k\).** Its degree is at most two and hence there are at most two choices of that factor when all the others and the \(k_i\)'s are fixed.

This removes the need to classify longer zero-translation arcs individually, which was not possible with the old proxy in R30. It is an algebraic consequence of the genuine common smooth/rough support (1), not of an assumed expansion property.

## 3. Repeated vertices and simple cycles: explicit counts

The weighted matrix trace is the sum over actual vertex tuples, with entries bounded by \(x^{o(1)}\). A tuple with repeated vertices has at most \(U V^{k-2}x^{o(1)}\) possibilities: rotate to make a repeated vertex the first one, choose which proper step returns to it, then among the first \(k-1\) steps one endpoint is prescribed and there are at most \(k-2\) free neighbor choices. The final closing edge also has prescribed endpoint. Consecutive equal vertices never contribute since the diagonal is zero. Similarly repeated shifts, repeated \(n\)'s, or repeated allocations can have their smaller counts exactly as in R30; no disjointness assumptions on these quantities are needed. The table count below also permits all repeated labels and shifts, as long as the physical vertices themselves are distinct.

For simple cycles use \(H=VD L^C\) as an upper bound for the genuine \(h\)'s and \(Y=x^\delta\), with
\[
                     \delta=b_*/(4k).
\]
There are two cases.

**All sensitive factors at most \(Y\).** Let the insensitive factor in row \(i\) be \(a_i=a_{i,i+1}\), so \(h_i=s_i a_i,\ h'_i=t_i a_{i-1}\), with \(s_i,t_i\) products of the fixed sensitive factors and \(\prod s_i=\prod t_i\). Put \(p_i=a_{i-1}m_i\). The true equations become
\[
                         s_i p_{i+1}-t_i p_i=-k_i .
\]
For the at most \(Y^{k(k-1)}\) choices of sensitive factors, choose \(k-1\) shifts of size \(DL^C\) and \(p_1\ll xDL^C\). The other \(p_i\)'s and the closing shift are determined; reject invalid arithmetic values. By the redesigned support, \(a_{i-1}\) is smooth below \(R_{\rm rough}\), and \(m_i\) rough above it. Thus \(m_i\) is exactly the above-\(R_{\rm rough}\) part of \(p_i\), uniquely determined. Even the cruder divisor multiplicity bound of R30 would suffice. The count is
\[
                  \ll xD^k Y^{k(k-1)} L^{O_k(1)}.           \tag{5}
\]

**At least one sensitive factor \(>Y\).** Choose such a cell \(a_{uv}\). By §2, the polynomial is nonzero, so fixing all other factors and shifts leaves at most two choices. In row \(u\), the product of the other factors is at most \(H/Y\), and the other rows have product at most \(H\). Counting the fixed-length ordered factor tuples by their elementary divisor-sum bound gives at most \((H^k/Y)L^{O_k(1)}\) choices of the fixed factors; multiply by \(D^kL^{O_k(1)}\) for the shifts. Then \(n_i=(h'_i-h_i)/k_i\) is fixed, and \(m_1 n_1\equiv1\bmod 2h_1\) selects one class (since any valid \(n_1\) is a unit there). The dyad for \(m_1\) has at most \(1+U/(2h_1)\ll U/(VD)L^C\) such points by (2), and the remaining vertices are determined by the actual cyclic linear system. This gives the bound
\[
                  \ll U V^{k-1} D^{2k-1}Y^{-1}L^{O_k(1)}.   \tag{6}
\]
Both counts are on the same vertex tuples; the possible many factor tables are explicitly overcounted, not treated as independent random labels.

Divide (5) and (6) by the scale \(UV^{k-1}\asymp x V^{k-2}\). The respective relative bounds are \(D^k Y^{k(k-1)}/V^{k-2}\) and \(D^{2k-1}/Y\), up to fixed log factors. The chosen parameters satisfy
\[
 (2k-1)\theta<\delta,\qquad
 k\theta+k(k-1)\delta<(k-2)b_* .
\]
For \(k\ge3\) these follow from the explicit bounds in (2). Both are therefore negative fixed powers of \(x\); the repeated-vertex count also saves \(V^{-1}\). Including the actual entry weights \(x^{o(1)}\), for some fixed \(c_k>0\),
\[
       \sum_{\text{closed }k\text{-tuples}}
                \prod_{i=1}^k |(G_\Sigma)_{m_i m_{i+1}}|
                        \ll UV^{k-1}x^{-c_k}.               \tag{7}
\]
The exponent \(c_k\) can be chosen below all three explicit slack margins. If one optimizes \(Y\) at given exponents \(v=\log V/\log x,\theta\), the first two margins balance at \(\delta=((k-2)v+(k-1)\theta)/(k(k-1)+1)\). Thus this particular count does not assert monotonically greater relative savings as \(k\) increases; at very small \(\theta\) the common margin is of size \(v/k\).

## 4. Even moments, same compressed operator, and the remaining projection

For odd \(k\), (7) only bounds an absolute closed-walk sum; odd traces of a Hermitian matrix can have cancellations of eigenvalues and do not imply an absolute spectral moment bound.

For every fixed even \(k\ge4\), nonnegativity of \(\operatorname{Tr}(G_\Sigma^k)\) and (7) yield
\[
                   \boxed{\operatorname{Tr}(G_\Sigma^k)
                        \ll UV^{k-1}x^{-c_k}.}               \tag{8}
\]
This is a genuine improvement of the R29 baseline \(UV^{k-1}L^{O(1)}\) in the stricter dyads. With the same class-constant compression \(H_\Sigma=G_\Sigma-E_\Sigma\) of R29 §7, use the already proved operator and Hilbert-Schmidt bounds on the correction:
\[
 \|E_\Sigma\|_{S_k}^k
  \le\|E_\Sigma\|^{k-2}\|E_\Sigma\|_{\rm F}^2
  \ll V^k D L^{O(1)} .
\]
Here \(S_k\) denotes the Schatten norm, \(\|E\|_{S_k}^k\) the sum of the \(k\)-th powers of the singular values. Relative to \(UV^{k-1}\) the right side has power saving \(VD/U\) in (2). The Schatten triangle inequality transfers (8) to that same compressed aggregate, reducing \(c_k\) if necessary. Therefore its positive eigenspace above \(V L^{-A}\), for any fixed \(A\), has rank
\[
              \boxed{\dim P_{\Sigma,+}
                      \ll (U/V)x^{-c_k}L^{kA}.}              \tag{9}
\]

This is an additional all-fixed-even-moment theorem in the genuinely supported redesigned proxy model, not an unconditional replacement of R30 on all rows. The relevant initial cell discrepancy and class-mean removal still use the earlier GRH input where required. The sole aggregate projection target from R29 remains a bound on the actual signed vector, for example \(\|P_{\Sigma,+}\alpha\|^2\ll U L^{-B}\) with the earlier Cauchy parameter order. Even the improved rank (9) does not establish that bound, and no claim of twin-prime infinitude is made.

