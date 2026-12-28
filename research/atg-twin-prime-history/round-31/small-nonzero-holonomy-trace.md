# Small nonzero holonomy: extending the real even-trace bound to a wider height range

R31 supplement to R30 and the fixed-power rough proxy extension. No earlier note is changed. The new estimate treats **all** actual closed walks, including nonzero product holonomy; it only concerns the even trace and exceptional rank on the same masked matrices.

## 1. Range and unchanged arithmetic input

Keep the actual adaptive slot allocation of [#011, §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex) and the common aggregate off-diagonal Gram matrix \(G_\Sigma\) of R29. Let \(k\ge3\) be fixed, \(UV\asymp x,\ L=\log x,\ V\ge x^{b_*},\ d\asymp D\). Instead of requiring the previous exact-holonomy range \(U\ge D^k V^{k-1}x^{\epsilon_0}\), assume
\[
 \boxed{\qquad U\ge V^{k/2}D^{3k/2}x^{\epsilon_0},
           \qquad D\le x^\theta,\quad \theta<b_*/(16k^2)
              \qquad}                                      \tag{1}
\]
for fixed \(\epsilon_0>0\). This implies \(U\gg D^2V L^C\) and \(U\gg VDL^C\) for every fixed \(C\). Hence the actual cross-conductor common-\(n\) argument and entry bound of R29 still give
\[
 |(G_\Sigma)_{m m'}|\le x^{o(1)}\quad(m\ne m'),\qquad
 \#\{\text{neighbors of given }m\}\le Vx^{o(1)} .
\]
In particular no new graph model is introduced.

For every fixed even \(k\ge4\) we will use the same redesigned proxy support of R31 for the zero-holonomy part: all supported \(m\)'s are rough above \(R=x^\sigma\) and all actual \(e,h\) prime factors are below \(R\). For \(k=3,4\) the zero-holonomy count is already available in R30 without that redesign (the two-edge zero-translation case was counted separately there). Thus the new nonzero-holonomy argument is independent of the redesign, and the even fourth-trace result is usable on the original proxy also, in the range (1). The original analytic discrepancy hypotheses remain distinct from the trace proof.

## 2. The small nonzero product difference fixes the initial vertex

Consider a closed walk with \(k\) nonzero edges, \(m_{k+1}=m_1\), and choose one actual witness \((e_i,n_i,d_i)\) for each edge, as before:
\[
 m_i n_i-1=2e_i h_i,\quad m_{i+1}n_i-1=2e_i h'_i,\quad
 k_i=d_i r_i=\frac{m_{i+1}-m_i}{2e_i}\ne0,\quad
 h'_i-h_i=k_i n_i .
\]
For a fixed sufficiently large \(C\) the real scales are
\[
 e_i\gg U/(D L^C),\qquad h_i,h'_i\ll H=VD L^C,\qquad
 0<|k_i|\ll D L^C .
\]
Put \(P=\prod_i h_i,\ Q=\prod_i h'_i,\ \Delta=P-Q\). The leading terms \(\prod_i m_i n_i\) cancel from the difference of products \(\prod_i(m_i n_i-1)-\prod_i(m_{i+1}n_i-1)\). All other terms are \(O_k((UV)^{k-1})\); the exact difference is \(2^k(\prod_i e_i)\Delta\). Consequently
\[
              |\Delta|\le C_k D^k V^{k-1}U^{-1} L^{C_k}
                             =:M .                          \tag{2}
\]
Here \(M\) is a real upper bound; if \(M<1\), the nonzero branch is empty.

The original linear relation \(h_i m_{i+1}-h'_i m_i=-k_i\), eliminated around the cycle, gives the exact equality
\[
 \boxed{\quad \Delta m_1
       =-\sum_{i=1}^k k_i\Big(\prod_{a<i}h_a\Big)
                            \Big(\prod_{a>i}h'_a\Big).\quad} \tag{3}
\]
Thus in the **nonzero \(\Delta\)** branch the initial physical vertex is uniquely determined, rather than ranging in an arithmetic progression. This holds also for repeated vertices, shifts, \(n\)'s or allocations.

## 3. Counting the nonzero branch

Choose \(P\le H^k\), then a nonzero integer \(\Delta\) with \(|\Delta|\le M\), and put \(Q=P-\Delta\), rejecting nonpositive or out-of-range values. If \(M\ge1\) there are at most \(2M\) choices of \(\Delta\). For fixed \(k\), the numbers of ordered factorizations of \(P\) and \(Q\) into \(k\) positive parts are the generalized divisor numbers \(\tau_k(P),\tau_k(Q)=x^{o(1)}\), uniformly for these polynomially bounded integers. No equidistribution of their prime factors is asserted. Then choose the \(k\) shifts \(k_i\) in their actual log-adjusted \(D\)-range. This gives at most
\[
                   H^k M D^k x^{o(1)}
             \ll \frac{V^{2k-1}D^{3k}}{U}\,x^{o(1)}          \tag{4}
\]
data tuples. Given these data, \(n_i=(h'_i-h_i)/k_i\) is determined, (3) determines \(m_1\), and the edge recurrences determine the remaining \(m_i\). All original positivity, divisibility, slot restrictions and intervals can be checked by rejecting invalid tuples. We count possible actual vertex tuples and do not multiply by the number of allocation witnesses: each valid tuple has at least one witness, and the full matrix entry weights were bounded separately in §1. Allowing all ordered factorizations is a permitted upper overcount, not a new set of sampled arithmetic inputs.

Relative to the R29 natural scale \(UV^{k-1}\), (4) is
\[
                    \frac{V^kD^{3k}}{U^2}\,x^{o(1)}
                        \le x^{-2\epsilon_0+o(1)}.           \tag{5}
\]
This is the additional power saving that allows the more general range (1). It uses neither an equality of prime-factor multiset products nor a zero-translation argument.

## 4. Combining with zero holonomy

If \(\Delta=0\), the factor-matching table and closure polynomial of R30/R31 apply unchanged: their only use of the old strict height range was to force this equality, or to ensure cross-conductor common \(n\) and the simple bound \(1+U/(2h_1)\) for the initial vertex. Both latter properties follow from (1).

For clarity, with \(Y=x^{b_*/(4k)}\), the two principal zero-holonomy counts of R31 are
\[
 \ll xD^k Y^{k(k-1)}L^{O_k(1)},\qquad
 \ll UV^{k-1}D^{2k-1}Y^{-1}L^{O_k(1)}.
\]
Here the second needs a nonidentically-zero sensitive-factor polynomial. With the redesigned cross-coprime proxy and pairwise distinct vertices this holds for every fixed \(k\): any identically vanishing sensitive variable would yield a proper zero-translation segment, forcing equality of the two segment endpoint vertices by their smooth/rough coprimality. Repeated vertices cost \(UV^{k-2}x^{o(1)}\) by the actual neighbor bound. For \(k=3,4\) on the original proxy the R30 counts already suffice; for \(k=4\) the only additional zero-segment count is \(\ll xD^2Vx^{o(1)}\). All of these ratios to \(UV^{k-1}\) have a fixed power saving when \(\theta<b_*/(16k^2)\) (or the earlier stricter constant choice in R30). This is the same factor-table count, with the same actual \(h_i,h'_i\) and the same closure equation, not an extrapolation of its estimates to \(\Delta\ne0\).

Combining the zero and nonzero counts proves that for a fixed \(c_k>0\)
\[
       \sum_{\text{closed }k\text{-tuples}}
                 \prod_i |(G_\Sigma)_{m_i m_{i+1}}|
                   \ll UV^{k-1}x^{-c_k}.
\]
The actual matrix entry factors \(x^{o(1)}\) are absorbed by reducing the positive slack exponent. For odd \(k\) this is only an absolute closed-walk product bound. For every fixed even admissible \(k\ge4\), it gives the genuine spectral moment estimate
\[
                       \boxed{\operatorname{Tr}(G_\Sigma^k)
                         \ll UV^{k-1}x^{-c_k}.}              \tag{6}
\]

## 5. Compression, rank, and explicit height interpretation

The residue-class-compressed aggregate is still \(H_\Sigma=G_\Sigma-E_\Sigma\) of R29. The previously proved bounds imply
\[
 \|E_\Sigma\|_{S_k}^k
 \le\|E_\Sigma\|^{k-2}\|E_\Sigma\|_{\mathrm F}^2
 \ll V^k D L^{O(1)} .
\]
The relative factor \(VD/U\) is power-small under (1). The Schatten triangle inequality transfers (6) to \(H_\Sigma\). Therefore its positive spectral space above \(V L^{-A}\) has dimension
\[
                  \boxed{\dim P_{\Sigma,+}
                          \ll (U/V)x^{-c_k}L^{kA}}           \tag{7}
\]
for any fixed \(A\), with \(c_k\) reduced if necessary. The class-average errors, where the analytic GRH input is used, and actual Cauchy normalization remain precisely those of R29.

For \(V=x^{v+o(1)}\), \(U=x^{1-v+o(1)}\), \(D\le x^\theta\), the new margin requires
\[
             v<\frac{2}{k+2}-\frac{3k}{k+2}\theta
\]
with a fixed positive distance from the boundary. In particular \(k=4\) now permits \(v<1/3-2\theta\), rather than the old exact-holonomy \(v<1/4-\theta\). The fourth trace thus covers any fixed lower-compact subrange below \(1/3\) by taking \(\theta\) sufficiently small. For larger fixed even \(k\) the range narrows; no uniform growing-in-\(x\) order is claimed. For \(k=3\) the wider triangle range is not an even spectral estimate.

**Status.** This is a fixed-power actual trace and rank refinement in a substantially enlarged unbalanced region. The nonzero product-difference branch was counted using the arithmetic values themselves, with the physical initial vertex fixed by (3). It neither establishes the required signed-proxy projection bound from R29 nor the twin-prime conjecture, nor a complete Type II transfer.

