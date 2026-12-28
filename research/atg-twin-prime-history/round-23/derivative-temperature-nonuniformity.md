# Fixed and moving arithmetic-derivative temperatures do not have the same prime-side main term

This is a short quantitative limitation for the actual positive observable in [Round 22, edge-algebras-and-near-returns.md, §4](../round-22/edge-algebras-and-near-returns.md). No new Lean proof or prime-pair lower bound is claimed.

Let \(A(n)=\sum_{q}v_q(n)/q\) be the logarithmic arithmetic derivative, \(g_z(n)=e^{-zA(n)}\), and
\[
 P_X(z)=\frac1X\sum_{X<p\le2X}\log p\,g_z(p+2),\qquad
 T_X=\frac1X\sum_{X<p\le2X,\ p+2\ {\rm prime}}\log p .
\]
Here all p and q indices are actual primes. Put \(L=\log X\), and \(C_2=\prod_{q>2}(1-1/(q-1)^2)\).

## 1. Fixed temperature limit on the actual prime population

For each fixed real \(z>0\), the PNT in fixed progressions gives
\[
 \lim_{X\to\infty}P_X(z)=M(z)
 :=\prod_{q>2}\left(1-\frac1{q-1}
                       +\frac{e^{-z/q}}{q-e^{-z/q}}\right).       \tag{1}
\]
Indeed \(p+2\) is odd, and at every odd q the limiting probabilities of \(v_q(p+2)=k\) are \(q^{-k}\) for \(k\ge1\), and \(1-1/(q-1)\) for \(k=0\). The joint law at finitely many q follows by CRT and the PNT in their fixed prime-power progressions. The tails of the exponents may first be truncated at fixed powers, with their limiting mass bounded by the corresponding \(1/\phi(q^k)\).

For the passage from a finite prime set to (1), use \(1-e^{-z a}\le za\) for \(a\ge0\). Uniformly in large X, the normalized log-weighted mean of \(\sum_{q>Y}v_q(p+2)/q\) is \(O(1/Y)+o(1)\). For \(q^k\le\sqrt X\), Brun–Titchmarsh gives a bound \(O(1/\phi(q^k))\) on its weighted divisibility frequency, so the sum is bounded by \(O(\sum_{q>Y}1/(q-1)^2)\). For \(q\le\sqrt X<q^k\le3X\), the raw progression counts give
\[
 \ll L\sum_{q\le\sqrt X}\frac1q
           \sum_{\sqrt X<q^k\le3X}\left(q^{-k}+X^{-1}\right)
 =O(L\log\log X/\sqrt X+L^2\log\log X/X).
\]
For \(q>\sqrt X\) there are at most two such factors of \(p+2\), counted with multiplicity; their contribution is \(O(X^{-1/2})\) pointwise. Thus the truncation error tends to zero as \(Y\to\infty\) for each *fixed* z.

The product in (1) has an explicit large-z law:
\[
 M(z)\sim\frac{2C_2e^{-\gamma}}{\log z}\qquad(z\to\infty).       \tag{2}
\]
For \(q\le z\) the ratio of its local factor to \(1-1/(q-1)\) is \(1+O(e^{-z/q}/q)\); sum these errors in dyadic q-bands, splitting at \(\sqrt z\), to get \(O(1/\log z)\). For \(q>z\) the difference of the local factor from 1 is bounded by
\[
 \sum_{k\ge1}q^{-k}(1-e^{-zk/q})\le z/(q-1)^2 .
\]
Their sum is \(O(1/\log z)\). Mertens' prime product then gives
\[
 \prod_{2<q\le z}\left(1-\frac1{q-1}\right)
 =\prod_{2<q\le z}(1-1/q)
        \prod_{2<q\le z}\left(1-\frac1{(q-1)^2}\right)
 \sim\frac{2C_2e^{-\gamma}}{\log z}.
\]
The order of limits throughout (1)–(2) is X first, then z.

## 2. An actual nonuniformity theorem, not merely a missing error estimate

Take two fixed numbers \(1/2<\alpha_1<\alpha_2<1\), with \(z_i=X^{\alpha_i}\). On a prime \(n\asymp X\) we have \(A(n)=1/n\); on a composite \(n\asymp X\), the AM–GM bound gives \(A(n)\ge2/\sqrt n\). Consequently, for either i,
\[
 P_X(z_i)=T_X+O\left(X^{\alpha_i-1}
                     +e^{-cX^{\alpha_i-1/2}}\right)
         =T_X+o(1/L).                                         \tag{3}
\]
In fact the actual temperature contrast itself is much smaller: on primes n,
\(0\le g_{z_1}(n)-g_{z_2}(n)\le(z_2-z_1)/n\).
On composites the difference is at most \(e^{-cX^{\alpha_1-1/2}}\).
The ordinary two-linear-form upper sieve bounds \(T_X=O(1/L)\), hence
\[
 0\le P_X(z_1)-P_X(z_2)
 \ll \frac{X^{\alpha_2-1}}{L}+e^{-cX^{\alpha_1-1/2}}
 =o(1/L).                                                     \tag{4}
\]
But (2) gives
\[
 M(z_1)-M(z_2)
 \sim\frac{2C_2e^{-\gamma}}{L}
          \left(\frac1{\alpha_1}-\frac1{\alpha_2}\right)>0
\]
in the sense of a positive leading coefficient. In particular, for every sufficiently large X,
\[
 \max_{i=1,2}|P_X(z_i)-M(z_i)|
 \ \ge\ \frac{C_2e^{-\gamma}}{L}
       \left(\frac1{\alpha_1}-\frac1{\alpha_2}\right)
       +o(1/L).                                               \tag{5}
\]
This lower bound on the absolute approximation error holds without any conjecture on twin primes. In unnormalized log-weighted sums its scale is \(X/L\). Thus comparing even two such moving temperatures by the fixed-temperature Euler law and expecting the signed contrast to cancel their approximation errors is false on the actual prime inputs. A finite collection of fixed temperatures with X tending to infinity first does not access this moving regime.

## 3. Distinction from the Cramér model in Hughes's shifted-prime comparison

The conclusion is specifically about extrapolating \(M(z)\), the fixed-temperature prime-side Euler product, not about the growing-cutoff Cramér model. As derived in R22 §4, for \(w=(\log X)^{B_0}\) with fixed \(B_0>0\) and
\(\Lambda_w(n)=\prod_{q\le w}(1-1/q)^{-1}1_{(n,\prod_{q\le w}q)=1}\),
one has, for the same fixed \(\alpha\in(1/2,1)\),
\[
 \frac1X\sum_{X<n\le2X}\Lambda_w(n)g_{X^\alpha}(n+2)
 =(2C_2+o(1))/L.                                              \tag{6}
\]
Here the power-temperature observable again isolates actual prime \(n+2\) up to a negligible error; the fundamental lemma and prime distribution in progressions at the fixed power sieve level evaluate the remaining small-prime exclusions on \(n\). This main coefficient is **independent of α**. It is not \(2C_2e^{-\gamma}/\alpha\), and (5) does not contradict (6). [Hughes, arXiv:2612.15815v1, Theorem 7](https://arxiv.org/html/2612.15815v1#S1.Thmthm7) is the external comparison audited in R22; its quoted error is not \(o(X/L)\) in these unnormalized critical weights. No stronger signed cancellation between different temperatures has been supplied on that scale.

For reference, the original [official family 007, Theorem 1.2](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/build/introduction.tex#L40-L89) asserts qualitative ordinary binary cancellation for fixed bounded multiplicative functions under its uniform nonpretentiousness hypothesis. Here every fixed \(g_z\) has finite squared distance to the constant character 1, since
\(\sum_q(1-e^{-z/q})/q<\infty\).
The moving power-temperature family is different from those fixed functions. In particular no growing-temperature quantitative lower estimate follows from that stated theorem.

The missing result is still an actual positive prime-pair lower bound, not the evaluation of another fixed-temperature Euler product.
