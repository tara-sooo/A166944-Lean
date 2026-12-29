# R71: the final factorable pin layer is not forced by its exact proper-factor marginals

R70 reduces the desired rare source extraction to a one-sided single genuine-prime AP lower with a padded convolution weight. We investigate whether the proper-factor comparisons of that weight, together with positivity, force the last layer. They do not. We give two exact controls: one on the full unit-residue CRT space, and a stronger same-interval reweighting of actual arithmetic points, including a version supported on genuine primes precisely at the square-root boundary. We also isolate a one-sided last-layer upper test that would be sufficient for the missing positive transfer. The controls are not counterexamples about the actual unweighted prime indicator, and the sufficient upper is not proved.

## 1. A nonnegative multivariate truncation preserving every proper CRT unit-residue marginal

Fix a finite set of actual tag primes \(\mathcal T\), all at least five. Let \(K\ge2\) be an integer, \(q_*=\min_{q\in\mathcal T}q\), and suppose
\[
                M_1=\sum_{q\in\mathcal T}\frac1{q-1}<1/2.
\]
On the product CRT space \(\prod_{q\in\mathcal T}(\mathbb Z/q^K\mathbb Z)^\times\), take independent uniform unit residues \(n_q\), and let \(Y_q=\min(v_q(n_q-2),K)\). Their independent tail probabilities are
\[
 b_q(0)=1,\qquad b_q(a)=\frac1{(q-1)q^{a-1}}
                   \quad(1\le a\le K).
\]
Put \(b(y)=\prod_q b_q(y_q)\), and \(|y|=\sum_q y_q\). In particular \(b(z)\) is the full CRT probability of \(Y\ge z\) for \(0\le z_q\le K\).

We replace the law of \(Y\) by a law \(P'\) supported on the downset \(|y|\le K-1\), as follows:
\[
 P'(y)=
 \begin{cases}
 \displaystyle \sum_{\substack{\varepsilon\in\{0,1\}^{\mathcal T}\\
                            |y+\varepsilon|\le K-1}}
        (-1)^{|\varepsilon|}b(y+\varepsilon),& |y|\le K-1,\\
 0,& |y|\ge K.
 \end{cases}                                                    \tag{1}
\]
This is a finite exact formula, including every repeated prime power, not a squarefree-only approximation. To see positivity, for \(|y|\le K-1\) write
\[
 t_q(y_q)=b_q(y_q+1)/b_q(y_q)\le1/(q-1).
\]
(The ratio occurs only when both indices are at most \(K\).) Then \(P'(y)/b(y)\) is the sum of alternating elementary symmetric functions of the \(t_q(y_q)\), through degree \(K-1-|y|\). The full sum of their absolute nonconstant terms is at most \(e^{M_1}-1<1\). Thus all the prescribed low-cell masses are positive. For any \(z\) with \(|z|\le K-1\), finite telescoping gives
\[
             \sum_{\substack{y\ge z\\ |y|\le K-1}}P'(y)=b(z).    \tag{2}
\]
Indeed the coefficient of \(b(w)\) in that sum is
\(\sum_{\varepsilon\in\{0,1\}^{\mathcal T},\,\varepsilon\le w-z}
(-1)^{|\varepsilon|}\), which is one for \(w=z\) and zero otherwise. Taking \(z=0\) gives total mass one. In particular (1) is a probability law and **all** lower total-degree joint divisibility marginals are exact.

To construct the new law on actual CRT unit residues, first sample \(Y'\) under (1), and then, conditionally on the full vector, choose the \(n_q\) independently and uniformly in the exact valuation shells specified by \(Y'_q\). This also preserves **all unit residue marginals** modulo every tag-product modulus \(d=\prod q^{a_q}\) with \(\Omega(d)=\sum a_q<K\). Indeed the joint law of all truncated variables \(\min(Y'_q,a_q)\) is determined by the joint tail probabilities (2) with \(|z|\le\sum a_q\), so agrees exactly with their base independent law. Projection of a uniform shell of \(q^K\)-residues to \(q^{a_q}\)-residues, if the valuation is below \(a_q\), is uniform on the corresponding shell: the number of lifts of each such residue is identical. If the valuation is at least \(a_q\), the projection is the single residue 2. Hence the conditional distribution after projection depends only on the truncated vector. Combining this with exact equality of its joint law proves that every unit residue modulo \(d\) has the original probability \(1/\phi(d)\), not just the residue 2. Independent auxiliary CRT coordinates can remain untouched.

On the other hand, the probability of the residue \(2\) modulo **every** product of \(K\) tag factors, counting multiplicity, is zero under the new law:
\[
              |z|=K\quad\Longrightarrow\quad P'(Y'\ge z)=0.    \tag{3}
\]
The same holds at larger degree. Thus it annihilates the entire support of every R70 nonnegative factorable weight of degree \(K\), whether unweighted or tilted, regardless of its factorization into proper pieces.

The perturbation can be extremely small in total variation. In the base law a low exact cell is given by full inclusion--exclusion over the next valuation at each coordinate. The Bonferroni error from the truncation (1) is bounded by its first omitted layer:
\[
  |P'(y)-P(Y=y)|\le
        \sum_{\substack{\varepsilon\in\{0,1\}^{\mathcal T}\\
                              |y+\varepsilon|=K}}b(y+\varepsilon).
\]
The base high-cell probability is at most \(B_K:=\sum_{|z|=K}b(z)\). On summing over the low cells, the multiplicity of any \(z\) in this displayed upper is at most \(2^K-1\). Consequently
\[
              \|P'-P\|_{\rm TV}\le 2^{K-1}B_K.                \tag{4}
\]
The conditional uniform lifting to unit residues just described has the same TV distance or less. By its positive generating series,
\[
 B_K=[t^K]\prod_{q\in\mathcal T}
                    \left(1+\frac{t/(q-1)}{1-t/q}\right).
\]
When \(K/(M_1q_*)=o(1)\), taking \(t=K/M_1\) gives
\[
           B_K\le(e M_1/K)^K\exp(o(K)).                        \tag{5}
\]
Indeed the log of the product is at most \(tM_1/(1-t/q_*)=K+o(K)\). This condition holds on the actual R67 rare tag families used in R68--70: \(q_*\ge e^u\) and \(M_1\ge\exp(-O(u/\ell_j(u)))/u\), while \(\log K=o(u)\). On a narrow fixed log-height band \(M_1<1/2\) is guaranteed by the prime reciprocal sum over that band, or even more strongly by a single dyad choice.

This is an exact positivity and proper-projection obstruction at **all** lower orders, not merely a counterexample matching finitely many fixed low moments. The CRT product period may be enormous compared with the intended parent scale \(X\); (1)--(5) do not claim it describes actual prime counts in a short portion of that period. We next give an actual same-scale arithmetic version for the target residue APs.

## 2. A finite-interval downset reweighting lemma

Let \(\mathcal S\) be any finite collection of actual integers \(N\in(X,2X]\), all congruent to 1 modulo six. For tag primes \(\mathcal T\) as above put \(d_y=\prod q^{y_q}\), and now let \(Y_q(N)=v_q(N-2)\), the full finite nonnegative valuations. Define actual AP counts
\[
                B(y)=\#\{N\in\mathcal S:d_y\mid N-2\}.
\]
For some scale \(Z>0\), suppose
\[
   B(y)\ge c Z/d_y\quad(|y|<K),\qquad
   B(y)\le C Z/d_y\quad(|y|\le K),                              \tag{6}
\]
with fixed \(c,C>0\). Write \(M=\sum_{q\in\mathcal T}1/q\), and assume \(C(e^M-1)<c/2\). The following is a deterministic statement about this single actual finite population.

Set, for \(|y|<K\),
\[
 C'(y)=\sum_{\substack{\varepsilon\in\{0,1\}^{\mathcal T}\\
                              |y+\varepsilon|<K}}
                  (-1)^{|\varepsilon|}B(y+\varepsilon),
 \quad C(y)=\#\{N\in\mathcal S:Y(N)=y\}.
\]
As before, \(C'(y)>0\): by the upper in (6),
\[
 |C'(y)-B(y)|\le C(Z/d_y)(e^M-1),\qquad
                 C'(y)\asymp Z/d_y .
\]
Also, the union bound on one additional factor gives
\[
 C(y)\ge B(y)-\sum_{q\in\mathcal T}B(y+e_q)
                     \ge(c-CM)Z/d_y>0.
\]
The upper \(C(y)\le B(y)\le C Z/d_y\) holds. Thus no artificial low cell need be added; every such cell contains actual members of \(\mathcal S\).

Define a nonnegative actual weight on this same population, and zero outside it:
\[
       w'(N)=
       \begin{cases}
           C'(Y(N))/C(Y(N)),& |Y(N)|<K,\\
           0,&|Y(N)|\ge K .
       \end{cases}                                             \tag{7}
\]
It is uniformly bounded in terms of \(c,C,M\), with positive bounded mass adjustment on each of its low cells. The exact same finite telescoping as in (2) proves
\[
 \boxed{\quad
 \sum_{\substack{N\in\mathcal S\\ d_z\mid N-2}}w'(N)
   =
   \begin{cases}
        B(z),& |z|<K,\\
        0,& |z|\ge K .
   \end{cases}\quad}                                           \tag{8}
\]
In particular the total mass (\(z=0\)) and the *actual* counts of the fixed residue 2 in all proper tag-factor APs are preserved exactly, while every degree-\(K\) tag-product candidate required by R70 is removed. Products with powers are included. This result differs from the CRT construction in Section 1: it is a finite reweighting of real integers at the actual scale, and asserts equality for the **target residue 2** of every proper tag product, not equality of all other residue classes of all those moduli simultaneously. The latter full-residue assertion was proved for the complete CRT law above. One can apply (7) independently inside any fixed collection of disjoint auxiliary residue strata on which (6) and its smallness inequality hold, preserving those stratified target counts as well.

Actual total variation, in the unnormalized \(L^1\) sense, is again controlled at the last layer. From Bonferroni applied to the next-factor events among the actual \(N\) counted by \(B(y)\),
\[
 |C'(y)-C(y)|\le
       \sum_{\substack{\varepsilon\in\{0,1\}^{\mathcal T}\\
                            |y+\varepsilon|=K}}B(y+\varepsilon).
\]
The actual number of high-cell points is bounded by \(\sum_{|z|=K}B(z)\). Therefore
\[
 \sum_{N\in\mathcal S}|w'(N)-1|
      \le2^K\sum_{|z|=K} B(z)
      \le C Z\,2^K H_K,\qquad
                     H_K=\sum_{|z|=K}1/d_z .                  \tag{9}
\]
If \(K/(M q_*)=o(1)\), then \(H_K\le(eM/K)^K\exp(o(K))\) by taking \(t=K/M\) in \(\prod_q(1-t/q)^{-1}\), just as in (5). The relative \(L^1\) change as a portion of the original mass, which is at least \(cZ\), is consequently at most a constant times \((2eM/K)^K\exp(o(K))\). Despite this small change, any weighted degree-\(K\) sum \(\sum_d\lambda_d\sum_{N:d\mid N-2} w'(N)\) is exactly zero for any \(\lambda_d\) supported on these tag products. In particular (8) applies to the whole repeated-factor convolution weight R70, not only its almost-squarefree portion.

## 3. Two realizations of the hypotheses at the actual arithmetic scales

### A. Real rough integers in the near-full height range

Take the actual rare-label band of R68--70 with \(u=o(L)\to\infty\), \(U=(1+\epsilon)u\), \(K=\lfloor\beta L/u\rfloor\), and \(\beta(1+\epsilon)<1-\eta\) with fixed margin \(\eta>0\). Let \(\mathcal S\) consist of the actual \(N\in(X,2X]\) of sign \(N\equiv1\bmod6\) with \(P^-(N)>X^b\), where fixed \(b>0\) is sufficiently small in terms of \(\eta\). For every \(|y|\le K\), \(d_y\le X^{1-\eta}\), so the ordinary free cofactor in \(N\equiv2\bmod d_y,\ N\equiv1\bmod6\) has interval length at least \(X^\eta/6\). Sieving the forms \(N\) for divisors up to \(X^b\) along this single progression removes one residue at each prime \(\ell\nmid6d_y\). At primes dividing \(d_y\) there is no removal (the fixed residue is 2). Elementary dimension-one lower and upper fundamental-lemma estimates at level \(X^{\eta/2}\) give uniformly
\[
                        B(y)\asymp_{\eta,b} X/(L d_y).
\]
For clarity, the main local product is comparable to \(1/L\), since the omitted primes have product \(\prod_{q\mid d_y}(1-1/q)^{-1}\le e^{O(M)}\), and the intersection errors are \(O(1)\) per squarefree sieve modulus. Their total level error is power-small against \(X/(L d_y)\) at the stated range. Choose \(b\) small enough that the ratio \(\eta/(2b)\) permits a fixed positive lower. The constants can be taken uniform for \(M\le1/2\). Choose the band width \(\epsilon\) small enough after those constants are fixed that \(\sum_{\mathcal T}1/q\le\log(1+\epsilon)+o(1)\) meets the smallness inequality of (6). Thus (7)--(9) hold with \(Z=X/L\). This is not just a period-averaged CRT construction: all its weights live on the actual rough integers in the same \(X\)-dyad, and it kills every degree-\(K\) source pin there, including any R68 points with a true-prime residual. It is not asserted to preserve the unweighted counts within the unknown subset of these points that are prime.

### B. The genuine prime population at the strict half-power boundary

Here the same control can even be supported on actual primes. Fix \(0<\alpha<1\), put \(K=\lfloor H^\alpha\rfloor\) for sufficiently large \(X\) so \(K\ge2\), and choose
\[
        u=\frac{L}{2(K-1/2)},\qquad U=u+\log2 .
\]
Use the actual R67 negative-profile prime family \(\mathcal T=\mathcal B_j(u)\) in the **single** dyad \((e^u,2e^u]\). All its genuine prime histories and costs are kept; the argument only uses its height restriction, and \(M\le\sum_{e^u<q\le2e^u}1/q=O(1/u)\). Its positive reciprocal mass is at least \(u^{-1}\exp(-C u/\ell_j(u))\) by the R67 actual counts. In particular \(M q_*/K\to\infty\) and (9) has this small-variation bound.

For every tag product with at most \(K-1\) literal factors,
\[
  \log d_y\le(K-1)U
            = L/2-u/2+(K-1)\log2\le L/2-u/3
\]
for large \(X\), since \(K=o(u)\). On the other hand every degree-\(K\) modulus has
\[
                   \log d_z\ge K u=L/2+u/2,\qquad
                   \log d_z\le L/2+u/2+K\log2<0.6L .
\]
Thus **every proper tag product is inside the relative individual GRH AP range, but every full tag product is above the square-root boundary**. Take \(\mathcal S=P_X^+=\{p\text{ prime}:X<p\le2X,\ p\equiv1\bmod6\}\) itself. Its actual \(B(y)\) on the proper moduli is \((1+o(1))X/(2L\phi(d_y))\), uniformly: the published Dirichlet GRH error \(O(\sqrt X L^{C_2})\) is relatively negligible by the factor \(e^{-u/3}\) in the modulus. These are reduced classes modulo \(6d_y\) with the proper sign. For all \(|y|\le K\), including the full layer above the boundary, the ordinary Brun--Titchmarsh upper on the same single reduced classes gives \(B(y)\ll X/(L d_y)\), as \(6d_y<X^{0.61}\) and \(d_y/\phi(d_y)=1+o(1)\). Therefore (6) holds with \(Z=X/L\) and fixed \(c,C\), and \(M\to0\) satisfies its smallness requirement.

Apply (7)--(9) to this actual prime population. The resulting weights are supported on **genuine primes only**, are nonnegative and uniformly bounded, and reproduce the unweighted prime count and *every* target AP count in the entire proper-product collection *exactly*. Nevertheless they annihilate every full product pin. The repeated-factor convolution weights \(f^{*K}/K!\) for this one dyad are truly triply well-factorable after the R70 \(O(u)\) log-height padding. Their maximum level is still \(X^{1/2+o(1)}\). Thus the control operates right at the boundary separating accessible proper layers from inaccessible total layers, even for the genuine prime-supported population, not on an unrelated set of artificial prime labels.

The same actual prime construction preserves a further arbitrary fixed auxiliary residue stratification, even with a moderately growing auxiliary modulus. Let \(M_0\le e^{u/12}\) be a positive integer coprime to six and to the tag primes. Run the finite lemma separately in each reduced residue class \(a\bmod M_0\) of the actual \(P_X^+\). The proper combined moduli \(6M_0d_y\) are at most \(\sqrt X e^{-u/4+O(1)}\), so the published GRH relative AP lower is uniform with \(Z=X/(L\phi(M_0))\) in each such stratum; the full combined moduli remain below \(X^{0.61}\), and Brun--Titchmarsh gives the uniform upper with this same \(Z\). All residues are reduced, and the local condition at \(M_0\) fixes only the specified actual class. The smallness condition on \(M\) is unchanged. Combining the weights from the disjoint strata gives exact (8) within **every residue class modulo \(M_0\)** jointly with all the proper target APs; nonreduced strata have no primes for large \(X\). The TV upper (9) sums back to the original order. In particular one may take \(M_0\) to be the least common multiple of all six-unit integers up to \(c_1u\) for sufficiently small absolute \(c_1>0\): the standard elementary Chebyshev bound on the log of this least common multiple is \(O(c_1u)\), while every tag is larger than \(e^u\). Hence the control preserves the true counts in arbitrary reduced residue classes of **all auxiliary moduli up to \(c_1u\) coprime to six**, including their simultaneous use with every lower tag-product target modulus. This is in addition to its joint pure-tag CRT projection statement in Section 1, which concerns the complete CRT law rather than the finite interval.

This does **not** mean the original unweighted primes have zero full-layer mass; we have changed their weights and that extra unweighted information remains essential. It proves that positivity, a uniform boundedness upper, all of these actual lower-order AP counts, and even prime support do not alone determine the missing high-order incidence. Its degree-\(K\) annihilation would also hold if some of the original full-layer prime incidence were very large; the change is confined at the bound (9). This is why a higher signed or genuine relative correlation cannot be replaced simply by repeated use of the strictly sub-half-power AP inputs.

## 4. A one-sided last-layer condition on the same genuine marked incidences

There is a precise sufficient upper, rather than a signed full comparison, for the final transfer. It identifies a potentially useful place to concentrate an analytic proof. Use \(f\) as in R70, \(0\le f\le1\), on the actual tag set, and write
\[
       \lambda_d^{(k)}=f^{*k}(d)/k!,\quad M_f=\sum_q f(q)/q ,
       \quad S_k=\sum_d\lambda_d^{(k)}
                     \#\{p\in P_X^+:d\mid p-2\}.
\]
There is an exact convolution identity on the **same true prime incidences**:
\[
 K S_K=\sum_d\lambda_d^{(K-1)}
           \sum_{\substack{p\in P_X^+\\d\mid p-2}}
                   \sum_{\substack{q\in\mathcal T\\q\mid (p-2)/d}} f(q).
                                                                    \tag{10}
\]
It handles repeated factors: \(q\) may already divide \(d\), and the quotient uses the remaining actual multiplicity. The sums here do not independently select a new prime parent.

Define the nonnegative soft-closed mass of the preceding layer by
\[
 C_f=\sum_d\lambda_d^{(K-1)}
            \sum_{\substack{p\in P_X^+\\d\mid p-2}}
                 \prod_{\substack{q\in\mathcal T\\q\mid(p-2)/d}}(1-f(q)).
\]
An empty product is one. For \(f=1\) this counts the marked incidences whose free residual has no further tag factor. For other \(f\) it is a bounded nonnegative weight, not an assumed distribution over the true residual factorization. The elementary product inequality \(1-\prod(1-f(q))\le\sum f(q)\) gives
\[
                          K S_K\ge S_{K-1}-C_f.                \tag{11}
\]
In particular a single one-sided estimate, on precisely this preceding layer, of the form
\[
                      C_f\le (1-c_0 M_f) S_{K-1}               \tag{12}
\]
for fixed \(c_0>0\), suffices for the final relative lower whenever \(S_{K-1}\gg (X/L) M_f^{K-1}/(K-1)!\). In that case (11) gives \(S_K\gg(X/L)M_f^K/K!\), which is the R70 single-prime condition (9) in its natural normalization (\(d/\phi(d)=1+o(1)\)). At the half-power boundary example of Section 3B the preceding-layer lower follows from the actual proper GRH counts, even with the tilt. No assumption about a prime residual is involved.

Equation (12) is an upper on a *closed cofactor cohort*; it need not establish the full signed AP law for each individual new pin. But it must save a positive fraction of the actual small \(M_f\) relative to the preceding mass. A fixed-factor upper for the closed cohort cannot do that when \(M_f\to0\). In particular an ordinary upper sieve whose leading bound is a constant greater than one times the preceding mass, even after multiplying by the heuristic exclusion factor \(1-O(M_f)\), does not imply (12). A simple inclusion--exclusion subtraction of the missing degree-\(K\) prime terms also cannot assume those terms are already known. The exact controls above make this obstruction strict: on the reweighted population, all lower-layer \(S_k\) agree exactly for \(k<K\), while every nonzero preceding incidence is closed so that \(C_f=S_{K-1}\). Such a population violates (12) for \(M_f>0\) without violating those previous comparisons. A new genuine-prime estimate at this closing precision, or independent positive birth information, is therefore necessary for this particular transfer.

**Status.** The main new results are (1)--(9), including the finite actual arithmetic reweighting and its genuine-prime-supported half-power realization, with TV paid at the small last-layer mass. They rule out deriving full-layer extraction merely from positivity and exact proper-factor AP statistics. Equation (12) isolates a weaker one-sided analytic comparison on the same physical residual and the preceding positive mass. It remains unproved. No new genuine parent-prime lower at the required rare scale, no independent fixed-proportion low-history supply, and no new twin endpoint is claimed.
