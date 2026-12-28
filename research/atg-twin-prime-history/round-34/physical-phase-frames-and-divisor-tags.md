# Exact modulation frames and deterministic divisor twists on the actual masked matrix

R34. The matrix here is the same genuine pre-Fourier allocation matrix as in R29–R32, including the power-scale version. We prove new exact phase-average and factor-partition bounds, and separate the fixed-residue improvement from the still missing projection estimate for the original signed sequence.

## 1. A modulation frame from actual edge differences

Write \(UV\asymp x\), \(d\asymp D\), \(S=x^\varepsilon\) (the same formulas also hold at \(S=L^K\)), and \(E=U/(DS)\), \(e\in[E L^{-C_s},E]\). Use the actual masked row
\[
 mn=2eh+1,\quad m'n=2eh'+1,\quad
 m'-m=2edr,\quad d\mid mn+2,\ m'n+2,\quad |r|\ll S L^{C_s}.
\]
Let \(W_d\) be its physical pre-Fourier allocation matrix, \(G_d=W_dW_d^*-\operatorname{diag}(W_dW_d^*)\), \(G=\sum_dG_d\), and \(H=\sum_d(I-C_d)G_d(I-C_d)=G-F\) the common residue-constant compression from R29. All weights have \(\sum_e|W_{d;m,(e,n)}|\ll L^{C_A}\), independent of \(S\), and actual column degree \(\ll S L^{C_s}\). Keep \(d\ll V\), the unbalanced height margin from the earlier arguments, and for the strong-frame regime \(DS\ll V\) with fixed power margin. The same diagonal bound \(\lambda_{\min}(H)\ge-\mu,\ \mu\ll V L^C\) holds. Use the high positive projection \(P\) of \(H\) at \(t=VS L^{-A}\).

For an odd prime \(q\), define the diagonal unitary \(D_a\) on the actual \(m\)-rows by \((D_a)_{mm}=\exp(2\pi i a m/q)\). Its exact conditional expectation is
\[
 \mathcal E_q(M)=\frac1q\sum_{a\bmod q}D_a M D_a^*
   = \big(M_{mm'}\,1_{\{m\equiv m'\bmod q\}}\big)_{m,m'}.
\]
Since the actual edge difference is \(2edr\), when \(q\nmid ed\) the residue restriction is \(q\mid r\). In particular if \(q\gg S L^{C_s}\) there is no retained off-diagonal edge of these columns.

The following bound does not require \(q\) to exceed all ordinary primes. Split the actual columns into three parts:
* If \(q\mid d\), all its row pairs are in the same residue modulo \(q\), but the sum of the original norms over \(d\asymp D,\ q\mid d\) is \(\ll VS L^C/q\) (there are no such \(d\) when \(q>2D\)).
* If \(q\nmid d,\ q\mid e\), a physical row at fixed \(m\) needs \(mn\equiv-2\bmod d,\ mn\equiv1\bmod q\). If insoluble it is empty, otherwise \(n\) is in one CRT class modulo \(dq\). The absolute row mass of these columns is \(\ll(V/(dq)+1)L^{C_A}\); the column mass is \(\ll S L^C\). Summing the Schur estimates over \(d\asymp D\) costs \(\ll S(V/q+D)L^C\).
* If \(q\nmid ed\), on a fixed residue class of \(m\bmod q\) each column has at most \(O(1+U/(edq))\ll(1+S L^{C_s}/q)\) rows. This gives \(\ll V(1+S/q)L^C\) after summing conductors. Both the full conditional expectation and its restriction to any such residue class have that bound.

It follows that
\[
                \|\mathcal E_q(G)\|
                         \ll V L^C(1+S/q+SD/V).             \tag{1}
\]
For the compression correction \(F\), a unit class modulo \(d\) has \(\asymp U/d\) full-dyad coordinates. If \(q\nmid d\), its intersection with any one \(q\)-class has relative size \(O(1/q+d/U)\). The same entry-sum argument as the short-interval projection lemma (R32) therefore bounds each compressed correction block by \((V/d)S L^C(1/q+d/U)\). If \(q\mid d\), use the full correction norm and sum over multiples of \(q\). Hence
\[
                   \|\mathcal E_q(F)\|\ll VS L^C(1/q+D/U).
\]
Since \(P\preceq (H+\mu I)/(t+\mu)\) by the spectral theorem, we obtain the actual frame bound
\[
 \boxed{\quad
  \left\|\frac1q\sum_{a\bmod q}D_a P D_a^*\right\|
       \ll L^{A+C}(S^{-1}+q^{-1}+D/V+D/U).
 \quad}                                                     \tag{2}
\]
In particular at \(q>S L^C,\ DS\ll V\) with fixed margins it is \(\ll S^{-1}L^{A+C}\). It holds for every test vector on the same physical rows, but is a bound for the **mean** of phase-shifted projection norms, not for its \(a=0\) term.

For the fixed-power rough redesign, choose \(S=x^\varepsilon,\ R=x^\sigma\) with \(\varepsilon<\sigma\); a prime \(q\asymp x^\rho\), \(\varepsilon<\rho<\sigma\), leaves all true/proxy \(m\)-labels and true \(n\)-labels unit at \(q\). On the unit coordinates the same averaging is obtained using the multiplicative characters modulo \(q\), by character orthogonality. Thus choosing \(q\) need not depend on the maximum ordinary prime exponent: the actual \(q\mid e\) columns have already been paid in (1). Alternatively choose \(q\) above that exponent, above \(D\), and above the shift-quotient bound if the parameter range permits; then the no-edge subcase suffices. For the old rough proxy the multiplicative averaging statement applies on the \(q\)-unit coordinates, not implicitly on all rows.

## 2. Exactly what survives twisting the original bilinear sum

For a character modulo the original conductor \(d\), the actual mask gives \(\chi(m)\chi(n)=\chi(-2)\). Hence the modulus of \(B_d\) is preserved by twisting both coefficients. But \(G_d\) (and its class-constant compression) already commutes with this diagonal twist, since every nonzero row pair has the same residue modulo \(d\). The individual high-projection norm is thus invariant, not improved by averaging such twists. A common character whose conductor divides all active \(d\)'s has the same limitation on their common aggregate. Different twists for different \(d\)'s no longer test a single common aggregate against a single vector.

For a new \(q\), twisting both coefficients is not an invariance of the original unconditioned sum. There is one exact, useful comparison that avoids this issue. Assume the just-described unit support at \(q\); partition the actual bilinear sum into the unit product residues
\[
 B_{d,b}=\sum_{mn\equiv b\bmod q}(\text{the original actual summands of }B_d),
 \qquad b\in(\mathbb Z/q)^\times .
\]
The sums keep their genuine \(d\)-mask and weights. With
\(B_{d,\chi}=B_d(\alpha\chi,\beta\chi)\), exact Fourier inversion and Parseval give
\[
 B_{d,b}=\frac1{\varphi(q)}\sum_\chi\overline{\chi(b)}B_{d,\chi},
 \qquad
 \sum_b|B_{d,b}|^2=\frac1{\varphi(q)}\sum_\chi|B_{d,\chi}|^2 .
\]
Use the original Cauchy support \(EV\) for each twisted sum; twisting does not change the outer coefficient sizes. Summing over \(d\asymp D\) and using \(DE V\asymp x/S\),
\[
 \begin{split}
 \sum_b\left(\sum_d|B_{d,b}|\right)^2
 &\ll D\sum_{d,b}|B_{d,b}|^2\\
 &\ll (x/S)L^C\,\frac1{\varphi(q)}
              \sum_\chi\sum_d (\alpha\chi)^*W_dW_d^*(\alpha\chi)\\
 &\ll x^2 L^C(S^{-1}+q^{-1}+D/V).
 \end{split}                                                 \tag{3}
\]
The last line uses (1), the original diagonal bound and \(\|\alpha\|^2\ll U\). In particular this is a true saving for each *fixed* residue \(b\) when \(q,S\) have suitable positive exponents. But reassembling the original unconditioned \(B_d=\sum_b B_{d,b}\) by Cauchy costs a factor \(q\) in the squared bound. The \(q^{-1}\) saving in (3) cancels, or for \(q>S\) the product \(q/S\) is worse. The exact frame average does not give the \(a=0\) projection.

When \(q\mid d\), character twists modulo \(q\) do preserve each original \(B_d\) on that subset. One may use (3)'s pre-residue average directly with the smaller number \(O(D/q)\) of such conductors:
\[
 \left(\sum_{d:q\mid d}|B_d|\right)^2
 \ll x^2 L^C q^{-1}(S^{-1}+q^{-1}+D/V),
\]
if \(q\le2D\); otherwise the subset is empty. This does not handle the complementary conductors and does not by itself provide an unconditioned saving.

## 3. A deterministic divisor tag of the genuine allocation

A second exact twist symmetry comes from partitioning columns by a deterministic tag \(Q=\mathcal Q(e)\mid e\), using actual divisors of the allocated ordinary-factor integer. This is a disjoint column partition, not an additional independent mark set. The tag is odd and coprime to 6 for the original ordinary slots. For every column in it \(mn\equiv1\bmod Q\) and \((Q,d)=1\). Hence \(W_{d,Q}W_{d,Q}^*\) and its raw off-diagonal part are block diagonal by \(m\bmod Q\), and
\[
 B_{d,Q}(\alpha\chi,\beta\chi)=B_{d,Q}(\alpha,\beta)
\]
for every character modulo \(Q\); the quadratic form and its spectral projections commute with these twists. This assertion refers to the raw block, or to a compression respecting the joint residue classes of \(d,Q\), not to the original \(d\)-only compression which could mix \(Q\)-classes.

Let \(P_Q\) be a spectral projection in the actual raw aggregate tag block. For unit labels \(\alpha_b\) of the class \(b\bmod Q\), the exact character covariance is
\[
 \mathcal R_Q=\frac1{\varphi(Q)}\sum_\chi
                   (\alpha\chi)(\alpha\chi)^*
              =\bigoplus_{b\in(\mathbb Z/Q)^\times}
                       \alpha_b\alpha_b^* .
\]
Consequently
\[
 \boxed{\quad
 \|P_Q\alpha\|^2=\operatorname{Tr}(P_Q\mathcal R_Q)
                    \le \operatorname{rank}(P_Q)
                         \max_b\|\alpha_b\|^2.\quad}         \tag{4}
\]
This is exact, without a near-orthogonality assumption or GRH. For the redesigned fixed-power rough support, an ordinary upper sieve in the class \(m=b\bmod Q\) gives \(\max_b\|\alpha_b\|^2\ll (U/Q)L^{-1+o(1)}\) if \(U/Q\) exceeds a fixed power of \(x\); the sieve chooses a fixed-power cutoff below both the rough cutoff and the class parameter length. All tags here are at most \(E\); for the power allocation this length condition holds. Alternatively the simpler bound \(O(1+U/Q)\) follows without a sieve. A small-modulus GRH discrepancy estimate is not needed to justify the upper bound in (4).

Write \(G_Q=\sum_d (W_{d,Q}W_{d,Q}^*-\operatorname{diag}(W_{d,Q}W_{d,Q}^*))\). The same across-conductor unique-\(n\) argument proves the useful per-tag bound
\[
 \|G_Q\|_{\rm F}^2
  \ll S L^C\sum_{\substack{v\asymp x\\v\equiv1\bmod Q}}
                         \tau(v)\tau(v+2)^2
  \ll (UVS/Q)L^C.                                          \tag{5}
\]
The first line is the physical weighted edge expansion of R32, retaining \(v\equiv1\bmod Q\). For the second, Cauchy and Shiu's fixed divisor-moment progression bounds apply to residues \(1,3\bmod Q\), both units because \(Q\) uses ordinary primes (all exceed 3) and \(Q\le E\ll x^{1-b_*}\). The factor \(Q/\varphi(Q)\) is paid by a log power. No inverse residue has been replaced by a free one.

For \(Q\ll V/D\), the actual row mass and negative denominator are respectively \(\|G_Q\|\ll VS L^C/Q,\ \mu_Q\ll V L^C/Q\), since \(mn\equiv1\bmod Q\) and the mask form one class for \(n\bmod dQ\). If the triangle term is bounded by the compensated size \((UV^2S/Q^2)L^C\), then (5) and the R32 negative-cube compensation give, at the natural per-tag threshold \(t_Q=(VS/Q)L^{-A}\),
\[
 r_Q=\dim P_Q\ll (U/V)(Q/S^2)L^C.
\]
Consequently (4) bounds the projected norm only by \(U^2/(VS^2)\) times a log power: the new factor \(Q\) in the rank cancels the twist covariance gain. This triangle premise is available, for example, whenever the global absolute triangle power saving is enough to pay the factor \(Q^2/S\); a uniform all-\(Q\) triangle improvement is **not** assumed. Summing over tags with their natural \(1/Q\) operator weights still leaves the ratio \(U/(VS^2)\) in the Cauchy high contribution.

There is a partial refined per-tag triangle gain in the **nonzero holonomy** branch of R31. All \(m_i\)'s of the tagged cycle lie in one unit class modulo \(Q\), so all \(n_i\)'s lie in the same unit class modulo \(Q\). Fix the ordered \(h_i,h'_i\) factorizations as in R31's nonzero count. Choosing \(k_1\) (of size \(O(DS L^C)\)) fixes \(n_1=(h'_1-h_1)/k_1\) if integral. Then every other shift must satisfy
\[
                         k_i\equiv(h'_i-h_i)n_1^{-1}\bmod Q .
\]
Thus for \(j\) edges the shift choices are at most \(O(DS L^C)(1+DS L^C/Q)^{j-1}\), rather than all \(j\) shifts chosen freely in this range. In particular \(Q\le DS\) gives a factor \(Q^{-(j-1)}\) up to log powers. For \(j=3\) the nonzero-holonomy count in R31 is thereby improved to
\[
 \ll \frac{V^5 (DS)^9}{U Q^2}\,x^{o(1)} .
\]
Relative to \(UV^2S/Q^2\) this is \(V^3D^9 S^8/U^2\) times a subpower factor, power-small in the widened strict triangle range. The unchanged zero-holonomy case cannot automatically use the same shift-count argument, since fixing a sensitive unknown factor changes the congruences on two shifts. This is a partial refinement, not a new all-tag bound.

Finally consider a genuinely large tag \(Q>V\). Each active residue class of \(m\bmod Q\) then determines a **single actual \(n\)** in its dyad, even across conductors. There are at most \(V\) such classes and at most \(O(UV/Q)\) active \(m\)-labels in the tag. Every closed cycle in one class has common \(n\) (hence product holonomy zero); such columns can have many clique triangles, and the absolute cycle count alone is not a new cancellation result. The sum of actual Gram column counts over the tag is at most
\[
                 O(D(E/Q)V)=O(UV/(SQ)),
\]
which also bounds its positive rank, since subtracting a nonnegative diagonal cannot increase the positive index of a PSD matrix beyond its rank. The row weight sum at fixed \(m\) over this tag is \(x^{o(1)}\): the unique \(n\) remains, masks are its divisor choices and (1) bounds their allocation mass. Hence \(\|G_Q\|\ll S x^{o(1)}\) here. The twist bound (4) gives at best \(U^2V/(SQ^2)\) times log factors, while direct support gives \(\|P_Q\alpha\|^2\ll UV/Q\) even without roughness. There may be \(O(Q_0)\) possible integer tags in a dyad \(Q\asymp Q_0\). Summing the latter estimates with the weight \(S\) yields the unsigned \(UVS\) scale, canceled by the original \(x/S\) Cauchy coefficient; the rank-based sum instead has the relative factor \(U/(SQ_0)\), at least \(D\) since \(Q_0\le E\) up to dyadic constants. These are valid upper-bound calculations, not assertions that the actual tags saturate them. A new restriction on the actual tag distribution or signed projections is required to improve them.

**Status.** The modulation frame and fixed-residue estimates (2)–(3), the deterministic-tag covariance identity (4), and the nonzero-holonomy tagged refinement are actual arithmetic bounds on the same physical input. They expose exactly the loss upon recombination and the limited benefit of large tags. The unconditioned signed projection estimate and complete twin-prime proof remain unresolved.

