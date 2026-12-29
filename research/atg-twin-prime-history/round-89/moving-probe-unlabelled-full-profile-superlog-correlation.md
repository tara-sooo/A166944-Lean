# R86: a moving-probe estimate for the original unlabelled physical graph and full actual prime-slot profile

This note takes a different route from the false relative root-moment estimate of the extended row-labelled graph in R84. It strengthens the **unlabelled** physical residual by moving only the auxiliary ideal probe count and shared-slot count. The endpoint arithmetic, group palettes and marked weights in the raw correlation remain exactly the original ones. Under external Dirichlet GRH it gives an explicit superlogarithmic range for the full actual prime-slot shifted-correlation theorem of #011. The result includes its original Wrough proxy row (by a moving-cell discrepancy proof), not merely the fixed-power-row replacement of R52. It does not yet carry the full original extraction with its Type I/II allocation and moving second-neighbor sieve: these require a separate bookkeeping argument. No positive-power shift, full two-prime lower or twin-prime infinitude is claimed.

Primary source throughout: OpenAI/math commit 0364b3e06d1c3b91010358658966a9ae79491f15, the September 24 Weighted Dilation Graphs companion, build/sections/02-transference.tex and 03-ideal-kernels.tex, and the September 17 Prime Predecessors with an Even Number of Prime Factors #011, build/sections/03-shifted.tex and 07-extraction.tex. We use the exact combinatorial identities and elementary inequalities in those proofs, and re-check their parameter-dependent estimates below. We do not use their fixed-parameter asymptotic theorem as if it were already uniform in a moving parameter. Dirichlet GRH replaces the fixed-power Siegel--Walfisz steps and supplies polynomial-height prime polynomial estimates; it is the previously stated external input.

## 1. Statement and parameter hierarchy

Let \(L=\log x,\ T=\log L\) (so T is the log-log scale of the source). Retain the source group geometry \(0<a<b<c_g<d_g<0.47\), \(\asymp T\) disjoint groups with reciprocal masses in fixed positive bounds, all small groups in exp([L^a,L^b]), all big groups in exp([L^{c_g},L^{d_g}]), and fixed marked count ell_0 and damping q in (0,1). Retain the actual endpoint core of #011 §03:
\[
 F(w)=\sum_{m p r=w_*}\alpha_m\chi_0(m)m^{i\sigma_0}
            {\bf1}_{p\in I_p,\ p\ {\rm prime}}p^{i\sigma_1}c_r ,
\]
with its genuine designated polynomial-height prime \(p\in[x^\tau,x^\eta]\), fixed \(0<\tau<\eta<1/4\), bounded actual integer coefficients (fixed L powers), row supported on \(P^-(m)>W=\exp(\sqrt L)\), and the original common parity sign at the two endpoints. The other endpoint is of the same form with its own coefficients; only the first row is required centered. In particular the remaining ordinary coefficient is the real source slot coefficient rather than an independently sampled residual. The raw cutoff \(\Psi\) has the original fixed compact support and fixed-log derivative bounds. We allow Z=x^{1+o(1)} in the original scaled cells (e.g. Z=x L^{O(T^\delta\log T)}); all scales used below remain polynomial with fixed margins.

Fix a small constant \(0<\delta<1\), for definiteness \(\delta=1/10\), and define moving parameters
\[
 m_*=\lceil T^\delta\rceil,\qquad
 P_*'=(m_*+1)\log(m_*+2)=T^{\delta+o(1)}=o(T).
\]
Here \(m_*\) is a number of probes, not the actual row integer m. Below write \(P=P_*'\). A cost described as \(L^{O(P)}\) has an exponent at most a fixed constant times P; its log is O(PT)=o(L^a). A loss \(\exp(L^{o(1)})\) in some shared-label error is also much smaller than \(\exp(L^a)\).

Allow the input integer shift K and all initial Mellin frequencies and extra row-character moduli up to \(L^{C_{\rm in}P}\) for some fixed \(C_{\rm in}\). For large x they are smaller than **every group prime** and than W, so all their prime factors are units on the actual row, designated prime and group prime factors. Take K nonzero, with K/Z power-small; in the moving range this is automatic. The only analytic row discrepancy hypothesis needed is the genuine source condition
\[
 \left|\sum_{m\in I}\alpha_m\chi(m)m^{-1+it}\right|
                  \le L^{-B_P},\quad
              \operatorname{mod}\chi,\,|t|\le L^{B_P},        \tag{1}
\]
for all intervals as in #011 and a moving exponent \(B_P=C_B P\) with C_B a sufficiently large fixed constant chosen after the other constants. This version is proved for the actual moving-cell source proxies in §5. We do not assume such an estimate for arbitrary rare row weights.

**Moving-profile conclusion.** For some constant \(b_0>0\) depending only on the fixed group data, ell_0 and delta, the actual full marked raw correlation satisfies
\[
 \sum_{w>0,\ w+K>0}\frac{\Psi(w/Z)}{w}\,
      w^{ia_1}(w+K)^{ia_2}\overline{F(w)}G(w+K)
      W_{\ell_0}(w)W_{\ell_0}(w+K)\varepsilon(w)\varepsilon(w+K)
         \ll \exp(-b_0 T\log T).                              \tag{2}
\]
The auxiliary raw graph weights and its full ordinary profile are unchanged. Only the internal choice of probes, precision and auxiliary shared slots moves. All choices in the proof are explicit functions of the above scales; fixed constants are chosen once. The proof in §§2--4 establishes (2), with any required extra fixed-log accuracy by reducing b_0 (and taking x sufficiently large).

For example, insert the exact R83 homogeneous high single-pin coboundary by its normalized Q-character average, with s<=exp(b_1 T log T), \(b_1<b_0/4\), and j of fixed-log height. All its phases and shifts then satisfy the allowed subpower bounds. The common complex multiplicative position twist in each character term is legitimate as well: its factors on shared group labels cancel exactly between the conjugate and ordinary endpoints (as did the original common parity); on stripping, its factors on the row, actual designated prime, extracted small mark and remaining residual are absorbed into the corresponding coefficient. The small-mark factor stays bounded, the long prime receives a character, and the row receives a character of the prescribed modulus. Nonunit positions are zero, and all group labels are units. Thus the same proof with this explicit common twist applies, without requiring the invariant ordinary core itself to be group-twisted. It follows from (2) that this full actual raw pin comparison is \(O_D(s^{-2}L^{-D})\) for every fixed D in this explicit superlogarithmic s range. There is no normalization cost from the character count. This application is to the original harmonic raw correlation with retained exact endpoints, and not to the extended row-labelled positive moment of R84. A separate Type II accounting for the outer sum is still needed; the physical residual is now dealt with at the indicated scale.

## 2. Moving ideal operator: explicit uniform costs

We follow the exact comparison-kernel construction of the source companion §03. The only new analytic step is replacing its SW character-cell estimate by the external Dirichlet GRH estimate, uniform for these moving moduli.

For the product of a prescribed nonempty set of slots using at most \(m_*\) slots per big group, its actual collapsed mass satisfies the source inequality \(\rho(n)\le L^\kappa/n\), where
\[
             \kappa=C_0(\log(m_*!)
                  +m_*\log\max(1,v_-^{-1}))=O(P).
\]
It comes from the exact multiplicity partitions and holds uniformly for the moving finite slot count. The elementary integer bilinear estimate has an absolute fixed-ratio constant, independent of that count. All nonempty free products have sizes at least exp(L^{c_g}); the upper logarithmic height is \(O(m_* T L^{d_g})=L^{d_g+o(1)}\). Thus their dyadic decomposition still has at most \(L^{d_g+1}\) terms. These estimates justify the same bilinear bounds for arbitrary tuple tests, not just product-dependent ones.

Let the desired ideal exponent be
\[
                       E_{\rm id}=\frac{c_0\ell_0\delta}{12}\log T .
                                                               \tag{3}
\]
The symmetric-probe bound of the source is
\(\theta_{m_*}=2\ell_0^{\ell_0}m_*^{-\ell_0}\), with full-component norm at most \(\theta_{m_*}^{s_i/2}\) in each block of at least \(c_0 T/3\) groups. Thus
\(- (c_0/6)\log\theta_{m_*}>E_{\rm id}+3\) for all large x. This bound is the exact hypergeometric/orthogonal component count in that proof, valid provided \(J+\ell_0\ge (m_*+\ell_0)(m_*+\ell_0-1)\); we will fulfill it explicitly. It holds for arbitrary correlated tuple tests by its same tensor symmetry proof.

Choose \(A_0>E_{\rm id}+m_* C_0\log3+10\), say twice that quantity. Allow moving ideal frequency exponent \(C_4=C_*P\), with fixed C_* sufficient for the external inputs and the Fourier cutoff described in §4. The sufficient parameter inequalities printed at the end of the source comparison-kernel lemma are
\[
 \begin{split}
 B_0&>A_0+2(d_g+1)+10,\\
 q_*,s_*&>2(B_0+\kappa+10)+d_g+1,\\
 h_*&>4q_*+\max(s_*,C_4)+B_0+10,\\
 x_*&>2B_0+d_g+1+h_*+10 .
 \end{split}
\]
Choose each right side plus a fixed margin. All are \(O(P)\); hence the character cutoff Q_id=L^{q_*}, Dirichlet cutoff parameter S=L^{s_*}, cell mesh \(L^{-h_*}\), and retained-cell threshold \(L^{-x_*}\) have logarithms O(PT). The number of cells, summands, inverse retained masses and squared character-frame costs are bounded exactly by \(L^{O(P)}\) in the source's formulae. All scales required large relative to these costs are at least exp(L^{c_g}), so the elementary minor and rational/phase localization estimates of the comparison lemma hold with these moving quantities. In particular the logarithmic derivative \(O(L^{C_4}+S)\) of the scalar major multiplier is exactly paid by the chosen mesh, irrespective of the moving frequency.

The remaining character-frame and reproduction estimates can be checked uniformly under Dirichlet GRH. For distinct primitive characters in the frame their product on a common modulus (at most \(Q_{\rm id}^2\)) is nonprincipal. All selected primes are larger than this modulus. Holding all but one selected prime fixed, the cell cuts its genuine big interval by another interval. Uniformly in that possibly short interval, the GRH prime-character estimate and partial summation bound its harmonic character sum, divided by the genuine V_g, by
\[
          \exp(-\tfrac12 L^{c_g}+O(T)) ,
\]
since \(\log Q_{\rm id}=O(PT)=o(L^{c_g})\). A slightly smaller fixed exponent in this exponential also suffices. This follows, for example, from the usual GRH explicit formula bound \(\sum_{p\le t}\chi(p)=O(\sqrt t\log^C(qt))\), uniformly at these moduli, followed by integration from exp(L^{c_g}). It beats the moving factors \(Q_{\rm id}^{5/2}L^{x_*}\) and all target \(L^{O(P)}\) precisions. Hence the Gram norm is <=2 and the pointwise reproduction error has the required moving size. No SW statement with a moving log-power modulus is being used without proof.

All the remaining ideal cancellation steps (orthogonal subset expansion, conditioning on the shared labels, independent-product comparison, alternating nonempty subsets) are finite identities and inequalities in these slot sets. Their absolute component-error count is at most \(3^{m_*|\mathcal B|}\), and \(A_0\) was chosen explicitly to cover it. The remaining full-component terms have size \(2L^{-E_{\rm id}-3}\). The pattern supremum sum is at most \(L^{C_1}\), where
\[
                 C_1=O(m_*+q_*+x_*)=O(P).
\]
Thus the exact original ideal family, with its moving probe count but with all original slot laws, has norm \(\le L^{-E_{\rm id}}\) uniformly in its real translation frequency and \(|\zeta|\le L^{C_4}\). This is a moving proof of the parameter claim, not insertion of a moving m_* in the printed fixed-m theorem.

## 3. Moving unlabelled physical transfer and endpoint pairing

Fix \(q\), the original group reciprocal bounds and ell_0, all independently of x. The exact physical and memory path identities in companion §02 remain finite combinatorial/probability identities for the moving finite J,m_* and path length. We now give the uniform estimates for each potentially parameter-dependent step. In this section call the source moment exponent \(N=2\lceil L^{0.52}\rceil\); it is not the integer position.

**Absolute costs.** In each group the number of unshared slots \(t_g\le m_*+\ell_0\). Its physical count bound and the memory promotion bound involve
\(\sup_{z\ge a}(z)_a\rho^{z-a}\) for a<=t_g with a genuinely fixed \(\rho<1\). This is at most \((C(a+1))^a\): use \((z)_a\le z^a\) and maximize \(z^a e^{-|\log\rho|(z-a)}\). The other factors \(V_g^{-a},v^{b-a},2^{t_g}\), and the at most \(4^{t_g}\) transfer subsets in the source memory row bound each cost \(\exp(O(t_g+1))\). Here the source ghost Schur weight v and \(\rho\) are fixed from q,v_+ alone; its per-group ghost bound is explicitly independent of all moving parameters. The column bound is the same by the exact factorial reversal and \(V_g^{b-a}\). Multiplying over O(T) groups and the ideal pattern mass \(L^{C_1}\) shows
\[
      C_{\rm abs},C_a,C_h=O(P),\qquad C_v,C_s=O(1).            \tag{4}
\]
For \(C_h\) this uses the same memory costs and the chronological fresh-point bound proof, with fixed factors per constrained coordinate; its boundary initial product is bounded, as checked below. Symmetrizations are **averages**, so no \(M!\) cost is lost. The small-group clean map sup \(\sup_{z\ge J+\ell_0}q^{z-J-\ell_0}(z-J)_\ell/V_g^\ell\) involves fixed ell and gives the displayed \(C_s\) independent of J,m. These are the explicit formulae in physical Schur, promotion-count, ghost ratios, small-map norm, and high-rank-path-bound respectively.

Choose a moving transfer target \(E=E_{\rm id}/2\) and \(G=E+C_v+4\); then eventually \(E_{\rm id}>G+C_s+2\). Let
\[
              J=\left\lceil\exp(C_J P)\right\rceil,
                    \quad J=L^{o(1)}
\]
with C_J a sufficiently large **fixed** constant after (4). The explicit rare-transfer inequality of the source,
\((c_0/2)\log\binom{J+\ell_0}{\ell_0}>C_a+G+3\),
then holds, as does its ideal symmetry size requirement. Notice the real scale of J: it is exponential in m log m and the moving precision exponent, but its logarithm is o(T), so it is still \(L^{o(1)}\). It has not been incorrectly taken polynomial in m.

**Uniform root CRT.** For a specified length-N physical path, the number of active group primes is at most O((J+ell_0)(N+1)T). Its active product has log size
\[
             O(J N T L^{d_g})=L^{0.52+d_g+o(1)}=o(L).
\]
Keep the deterministic active-prime damping factored out exactly as in the original proof. The remaining independent-residue omission sum mean is O(NT), and its product survival is >=exp(-O(NT)). Truncate consecutive Bonferroni sums at degree \(h_{\rm crt}=\lceil C P N T\rceil\) with C sufficiently large **fixed** after (4). Their relative gap, bounded by \((e\,O(NT)/h_{\rm crt})^{h_{\rm crt}}\) divided by the survival, is <=exp(-C'PNT) with C' as large as needed (P tends to infinity). Each term adds at most \(h_{\rm crt}\) group primes and a choice of one of at most N+1 residues. The log of the number of terms and the log of their joint moduli including the active product are \(O(h_{\rm crt}(L^{d_g}+\log N+\log T))+O(J N T L^{d_g})=o(L)\). The true CRT rounding error on any polynomial-height interval is exp(-gamma L+o(L)), hence negligible even relative to the active density times the survival factor. Summing the errors over actual paths loses at most \(\exp(O(PNT))\) by (4) and the original independent initial factorial mass <=1. Choose the constant in \(h_{\rm crt}\) to dominate this. This proves the needed moving relative root-replacement error, not merely the printed fixed-A version.

**Memory truncation and the clean measure.** Since \(N/P_{\rm big}\ll\exp(-L^{c_g}+O(T))\), where \(P_{\rm big}=\exp(L^{c_g})\), the tilted per-prime density differs by that relative size. Across \(O(JT)\) active coordinates its product ratio and the unitary square-root identification differ by \(1+O(JTN/P_{\rm big})=1+o(1)\). The same holds for fresh integrations. Multiplying these errors by absolute ideal mass \(L^{O(P)}\) is still exp(-L^{c_g}+L^{o(1)}). The free/active collision ban costs at most \(C J m_* T/P_{\rm big}\) (one fresh atom bound per candidate pair), again negligible after that mass. These are explicit moving replacements of the source clean-measure error terms; no untracked \(O_J\) is needed. Because the original small-residue Fourier reduction is an exact unitary decomposition, the clean norm is at most \(2L^{-E_{\rm id}+C_s}\). The memory cap B=L² is unchanged: at most \(O((m_*+\ell_0)TN)=L^{0.52+o(1)}\) stores occur, so a cap violation needs B minus that many ghost births. The same doubled-birth bound costs
\(2^{-B+O(m_*TN)} \exp(O(PNT))=\exp(-\Omega(L^2))\).
The initial empty-memory vector norm is bounded since its big-list density ratio is \(1+O(JTN/P_{\rm big})\); the small initial harmonic mass is still <=1. These estimates hold uniformly with the moving J.

**Rare transfers.** The source proof's omitted small product uses only ell_0 labels per small group. Its log size is \(O(\ell_0 T L^b)<L^{c_g}\), independent of the moving J. Its choices remain distinct modulo every eligible big prime. The shift K is smaller than every group prime; all required inversions in that proof are valid. Thus its exact dirty norm estimate
\(2L^{C_a}(B/\binom{J+\ell_0}{\ell_0}^{|\mathcal S|})^{1/2}\)
holds as written, with the explicit C_a and J above. Enlarging C_J slightly makes it at most half the desired \(L^{-G}\) norm; the clean bound supplies the other half. This is the crucial quantitative use of moving shared slots.

**Distinct births.** In the truncated memory expansion the source equality-rank argument allocates at most
\(A_* \le(J+\ell_0)O(T)(N+1)+(N+1)O(T)B=L^{O(1)}\)
addresses with a fixed exponent for all sufficiently large x along the moving schedule, since J=L^{o(1)}. Thus its rank-r coefficient sum is \(\le L^{C'r}\) for a fixed C'. The high-rank absolute cost is
\(L^{C_h(N+1)}(C/P_{\rm big})^r\) with (4). Choose the threshold
\(r_0=\lceil C'' N T/L^{c_g}\rceil\)
with \(C''=C P\) and C fixed sufficiently large to beat \(C_h+E\). The large-rank sum is then \(o(L^{-EN})\) with uniform margins. For small rank each equality inserts birth phases on at most 2r affected edges, exactly as in the finite source identity. Their norm is at most \(L^{C_a}\) whilst unaffected edges retain the complete signed contraction. The relative exponent error per N is
\[
        O\big((r_0/N)(G+C_a+C')\big)
           =L^{-c_g+o(1)} + L^{-0.52+o(1)}=o(1).
\]
All ghosts retain their fixed C_v cost. Consequently the printed small-rank calculation yields \(L^{(-G+C_v+o(1))N}=o(L^{-EN})\) uniformly. The memory tail and the moving CRT error already paid are smaller. The return Fourier identity and exact noncollision expansion are unchanged. This completes the unlabelled physical moving transfer:
\[
  |I|^{-1}\sum_{n\in I}
           \langle u_n,(\mathcal A\mathcal A^*)^{\lceil L^{0.52}\rceil}u_n\rangle
                         \le L^{-2R E} .                     \tag{6}
\]
We have explicitly used only the original group labels at the internal states; no polynomial row label is constrained at each visit. Thus (6) is not the false row-labelled relative moment of R84.

**Endpoint pairing.** The source §04 norm estimate is independent of J: for a true mark list product P(S') dividing n, the invariant ordinary argument divides n/P(S'); the divisor moment costs \(X/P(S')\) times fixed log powers, since \(P(S')\le\exp(O(JTL^{d_g}))=x^{o(1)}\). Summing the true lists with their reciprocal normalizations is <=1 by the original factorial-mass identity. The endpoint coefficient bounds have fixed log powers and at most a fixed divisor power; the marked lift vectors still have squared norms \(XL^{O(1)}\), with the exponent independent of J, m, and all the moving phase moduli. Their sup norm is the original \(\exp(O(\sqrt L))\) since their rough factors are Wrough and the designated prime is polynomial height. In the root PSD pairing proof the block length has logarithm \(O(JTL^{d_g}+\log |K|)=L^{d_g+o(1)}\), and endpoints have shift displacements on that scale. The original factor obtained from the sup and block length is
\(\exp(O((L^{d_g+o(1)}+\sqrt L)/R))=O(1)\).
The coset version of R52 may equally be used. Inserting (6) into the same Holder proof therefore gives actual unlabelled signed physical residual \(O(L^{-E+O(1)})\) in harmonic normalization. No growing endpoint normalization has eaten the ideal gain. This is why the moving-probe approach can differ from a relative row-labelled operator-moment claim.

## 4. Uniform stripping, comparison correlations, and Fourier tails

The remaining calculation uses the original full actual #011 §03 prime-slot proof; in particular it does **not** require the sharp square-root bound for an entire Wrough row at arbitrary polynomial times of R52. This distinction matters for the actual source proxies in §5.

**Logarithmic Fourier truncations.** For all fixed-dimensional separations of the smooth functions in this shifted-correlation proof, choose frequency cutoffs \(L^{C_T P}\) for fixed constants C_T large enough relative to the input frequency bounds. The derivatives of the raw magnitude cutoff have the stated fixed-log bounds. At these cutoffs a *fixed* sufficiently high integration-by-parts order bounds an L1 tail by \(L^{-A P}\) for any fixed A. The absolute operator/coefficient costs in the moving proof are all \(L^{O(P)}\); choose the order greater than their fixed proportionality constant to the cutoff exponent. The resulting retained frequency range is included in the initial choice \(C_4=C_*P\). There is no change to C4 after the ideal family is fixed: first fix cutoff exponents and bounds, then the ideal parameters, then the (fixed) integration order. C1 is only linear in C4, as verified in §2, so this order is noncircular. The actual external smooth cutoff L1 norms remain fixed-log (not \(L^{O(P)}\)); only the internal comparison coefficients/marked suprema have the latter cost. If needed an externally separated ratio-cutoff family with its own norm cost must be paid separately in Type II. This distinction is essential to preserve the \(L^{-E+O(1)}\) residual gain.

**Actual shared/free overlap errors.** In the stripping proof there are O(JT) shared draws; the number forbidden on each is \(O(JT+L+m_*T)\) for actual endpoint prime divisors, free labels and other shared labels. With true reciprocal atom \(\ll\exp(-L^a)\) the union error is polynomial in J,T,L times that exponential. The worst damping loss is \(q^{-2(J+\ell_0)\#g}=\exp(O(JT))\). The remaining unshared-mark suprema grow by at most \(L^{O(P)}\): the same bounded function \(q^{z-t}(z)_t/V^t\) for t<=m_*+ell_0 has log at most O(t log(t+1)) per group. The ordinary coefficient still has a fixed divisor power. Thus shared-overlap errors are \(\exp(-L^a+L^{o(1)})\), much smaller than the desired precision. For a free label dividing an endpoint the original sum over its actual multiples has bound \(L^{O(P)}/p\), by invariant ordinary coefficients and fixed divisor moments after dividing by that label. There are O(m_* T) such labels and each is >=exp(L^{c_g}); these errors are likewise negligible. All multiplicative character coboundary phases in a normalized Q-character term commute with the unit shared dilution exactly; their unit moduli here are smaller than group primes. Common parity cancels under the same shared dilation as in the original. Consequently the exact stripping identities give the unchanged raw marked correlation and the original separated nonraw comparisons, uniformly in these moving parameters.

**Nonraw coefficient budget and minor arcs.** Moving cell/kernel decompositions, marked-weight suprema and reciprocal free-product atom bounds from §2 cost \(L^{O(P)}\) in absolute normalization; the four-factor convolution still uses a **fixed** divisor moment order. Let H' be the original product size of the two nonempty free-product cells. Each has height at least exp(L^{c_g}); H' has log size \(O(m_*TL^{d_g})=L^{d_g+o(1)}\). Choose Dirichlet arc threshold \(\mathcal R=L^{C_R P}\) with C_R sufficiently large fixed after these cost exponents. Approximation to K theta with denominator at most floor(H'/\(\mathcal R\)) and the normalized integer bilinear bound on the actual free products show that the minor-arc multiplier is at most \(L^{O(P)}\mathcal R^{-1/2}\), since \(\mathcal R\) is smaller than both free-product scales by an exponential margin. This beats \(L^{-A P}\) for a prescribed fixed A after choosing C_R. Parseval pays the actual endpoint norm factors, which are \(Y L^{O(P)}\) in squared norm, where Y=ZH'. On major arcs keep centers over **all** rational \(a/(|K|r)\), \(r\le\mathcal R\), of half-width comparable to \(1/\mathscr H\), where \(\mathscr H=|K|H'/\mathcal R\). There are only \(L^{O(P)}\) such centers, since |K| itself has that size. For the present moving subpower range we can pay this count directly. The rational-character expansion modulus, all its prime factors, and any gcd-sector splits have size \(L^{O(P)}\), smaller than group prime factors and W. Thus the first endpoint's m, small mark p_s and designated long prime p are units there.

**Major arcs with the original four-factor endpoint.** The small-mark extraction of #011 §03 still uses one of the fixed ell_0 slots of an actual small group (the free marks belong to big groups). Its coefficient b_s(p_s) remains uniformly bounded. Its prime-square error in squared endpoint norm is \(\ll YL^{O(P)}\exp(-L^a)\), by the same actual multiples count. After rational-center and gcd-sector character expansion we obtain exactly the original four factors
\[
         P_s(t)\,P_l(t)\,{\cal R}(t),\qquad
 {\cal R}(t)=\left(\sum_m \alpha_m\chi_m(m)m^{-1+i\sigma_m+it}\right)
            \left(\sum_v d_v v^{-1+it}\right).
\]
Here the small prime has scale \(P_s^\mathrm{size}\in[\tfrac12\exp(L^a),\exp(L^b)]\), the actual long prime \(P_l^\mathrm{size}\in[x^\tau/2,x^\eta]\), and the residual coefficient d_v has bound \(L^{O(P)}\), with true ordinary residual and big-mark restrictions included. Only four convolution factors occur; for every subproduct of length U_0 the reciprocal coefficient square norm is \(L^{O(P)}/U_0\) by a fixed divisor moment. Twists, residue splits and phases preserve these magnitude bounds.

Use the original local Mellin inequality with bandwidth \(\mathscr H\). Its kernel proof and constants with fixed derivative order are uniform for these subpower \(\mathscr H\). The local error \((\mathscr H/Y)^2\) is fixed-power-small since \(\mathscr H/Y=|K|/(Z\mathcal R)\). The time tail is rescaled exactly as in its original mean-square argument: truncate at \(T_0=L^{C_8P}Y/\mathscr H\), with fixed C_8 sufficiently large, and choose an adequate fixed decay order in the local Mellin kernel. Its tail cost is \(YL^{-A P}\) even after all \(L^{O(P)}\) coefficient bounds. Retained logarithmic Fourier separations have cutoff \(L^{O(P)}\) with fixed sufficiently large integration order, as above; they can be absorbed as shifts of t. Note \(T_0=o(Y)\), since \(\mathscr H\ge\exp(L^{c_g}-O(PT))\).

For \(|P_s(t)|\le L^{-C_9P}\), the mean square of the other three factors on this interval is \(L^{O(P)}\), since \(Y/P_s^\mathrm{size}\) is larger than \(2T_0\) by the gap \(b<c_g\). Choose C_9 large fixed. On exceptional unit intervals use the original growing power \(j_0=\lfloor\log Y/\log(2P_s^\mathrm{size})\rfloor=O(L^{1-a})\). Its coefficient factorial inequality is exact. The number of separated exceptional intervals is bounded by
\[
     \exp\!\big(O(L^b+L^{1-a}(T+P T))\big)=Y^{o(1)}.
\]
This follows from the original separated-point mean square with threshold \(L^{-C_9P}\), the factorial \(j_0!\), and \(Y(P_s^\mathrm{size})^{-j_0}\le 2P_s^\mathrm{size}2^{j_0}\). The extra moving threshold exponent is \(L^{o(1)}\) in the logarithm and hence does not change the sparse power estimate. The scale of \({\cal R}\) is \(Y/(P_s^\mathrm{size}P_l^\mathrm{size})>Y^{0.6}\). Its evaluation-vector Gram matrix on separated exceptional times has absolute row sum \(O(U_0\log Y+Y^{1/2}|\mathcal J|)=O(U_0\log Y)\) by the original first/second derivative estimates (times are <=Y), so \(\sum_{\mathcal J}\sup|{\cal R}|^2\le L^{O(P)}\). No uniform growing-order divisor moment has been inserted.

At times \(|t|\ge L^{C_{10}P}\), choose C_10 sufficiently large relative to all retained time shifts and required precision. The Dirichlet GRH explicit-formula prime estimate at polynomial heights, on the actual designated prime interval, gives
\[
     |P_l(t)|\ll L^C x^{-\tau/2}+(1+|t+\sigma_1|)^{-1}L^C .
\]
For nonprincipal characters only the square-root term is necessary; for principal characters this second term is the partial-summed oscillatory main integral. Uniformity at these times follows by Perron for -L'/L(s-it,chi): at half-integer summation endpoints of size P_l, move to Re(s)=1/2+1/log(P_l) under GRH, at polynomial contour height much larger than |t|+P_l. The zero-free distance on that vertical line and the usual logarithmic-derivative bound give O(sqrt(P_l) log^C(xq)) for the weighted Mangoldt error; choose horizontal heights away from zero ordinates and then exclude prime powers. In the principal case the pole at 1+it gives the actual oscillatory integral on the prime interval; partial summation bounds its reciprocal version by O(log^C(x)/(1+|t|)). These estimates permit all polynomial heights with a fixed log-power error, including after restricting the interval endpoints. Hence the long prime supplies \(L^{-A P}\) at these high times. Together with the sparse Gram bound it pays the exceptional-time integral.

At the remaining \(|t|\le L^{C_{10}P}\) use the genuine moving **low-time** discrepancy (1). Its B_P constant is chosen after the preceding arc, time and frequency bounds. All new moduli are \(L^{O(P)}\), the other three factors have fixed-log/moving-\(L^{O(P)}\) absolute bounds, and the time interval length is \(L^{O(P)}\). Thus (1) supplies any desired comparison precision \(L^{-A P}\), by choosing C_B sufficiently large. This is exactly the source sparse/high-prime/low-row argument with its explicit thresholds moved; no square-root bound for the full Wrough row at polynomial times is presumed.

We have now verified the minor and major comparison bounds, their moving-separated coefficient sum \(L^{O(P)}\), and their Fourier tails, all negligible relative to \(L^{-E}\) and indeed \(L^{-A P}\) with suitable constants. Subtract the separated nonraw terms from the controlled physical residual. This proves (2) for the unchanged actual full-profile raw correlation. The moving-precision statement refers to this complete calculation, not merely its retained fixed-log Fourier terms.

## 5. The original exact-cell Wrough proxy at moving precision

For clarity the actual #011 extraction uses \(I_{\rm pr}={\bf1}_{\rm prime}\) or \(I_\gamma={\bf1}_{P^-(m)>x^\gamma}\), with fixed factor ranges of positive polynomial height and fixed gamma>0. Its proxy is
\[
 B_I(m)=c_I(C_Y){\bf1}_{P^-(m)>W},\quad
 c_I(C_Y)=\frac{\sum_{m\in C_Y}I(m)}{\#\{m\in C_Y:P^-(m)>W\}},
 \quad C_Y=(Y,e^\Delta Y],\quad \Delta=L^{-S_1}.
\]
Choose \(S_1>C_B(2P)+10\), more precisely \(S_1>2B_P+3\), with \(S_1=O(P)\). Full-cell ratios are defined before any range restrictions, exactly as in the source. Since both I select subsets of the actual Wrough integers at large x, \(0\le c_I\le1\) whenever defined.

Here is a uniform proof that these **actual same proxies**, not new modeled coefficients, meet (1). At this moving width every ambient full cell still has actual interval length \(Y\exp(-O(PT))=Yx^{-o(1)}\) with a fixed positive power height. Its exact Wrough denominator is \((1+o(1))\Delta Y V(W)\). To see this, simple consecutive Bonferroni truncations of the actual avoidance of primes <=W at degrees of order T² have total modulus level and total term count at most \(\exp(O(\sqrt L T^2))=x^{o(1)}\). Their independent Bernoulli mean gap is \(O(T)^{h}/h!\), which is \(o(V(W))\) by Mertens, and true CRT rounding on this actual long cell is negligible. Thus the denominator is positive uniformly even though S_1 moves.

For principal characters (all supported m are units at the indicated moduli), the unweighted alpha \(I-B_I\) sums to zero on every full cell exactly. The oscillatory reciprocal weight \(m^{-1+it}\) changes by \(O(\Delta(1+|t|)/Y)\) on such a cell. Bound the two cut cells of any given interval by their actual length plus one, and sum the complete-cell variations over the ambient log range O(L). This yields \(O(L\Delta(1+|t|)+x^{-c})\), sufficient for (1) by the chosen S_1, uniformly for \(|t|\le L^{B_P}\).

For a nonprincipal character, all prime indices in the support are units. Uniformly on every interval inside a dyad [Y,2Y], the sum of \(\chi(m)\) over Wrough integers is at most \(Y W^{-1/2}L^C\). Indeed discard integers with a repeated prime >W at cost \(O(Y/W)\); on the remaining integers fix the product a of all but the unique largest prime p, with a<=2Y/W. The actual p interval and condition p>all factors of a are intervals. GRH for prime characters gives \(\sqrt{Y/a}L^C\) after fixing a, and summing that upper over a<=2Y/W gives the claimed bound. The same argument covers \(I_\gamma\) (a stronger threshold) and \(I_{\rm pr}\). Multiplying the Wrough sum by its actual constant \(c_I(C_Y)\le1\) on each full or partial cell preserves the bound. Partial summation with \(m^{-1+it}\) costs \(L^{O(P)}\); the number of actual full cells is at most \(L^{O(P)}\). The resulting absolute nonprincipal discrepancy \(\exp(-\tfrac12\sqrt L+O(PT))\) beats (1). No sharp whole-product estimate at polynomial time is needed. This establishes (1) for the true moving-cell proxy with exactly the original coefficient bounds and principal centering. This section verifies only discrepancy and denominator; a uniform check of the numerator density bounds used for positive extraction and the outer Type II parameter choices is separate.

## Result and scope

The moving-probe ideal and physical proof, explicit J/m/CRT capacity, and moving full-profile comparison proof (with relative Fourier truncations) give an actual full prime-slot shifted correlation of size \(\exp(-b_0 T\log T)\) under Dirichlet GRH and moving discrepancy (1). The actual original #011 Wrough proxies satisfy that discrepancy at the stated moving cell width. The normalized exact R83 pin/coboundary gives explicit relative single-pin raw cancellation for \(s\le\exp(b_1 T\log T)\). This addresses the full ordinary profile in that superlogarithmic raw-shift range rather than just the marked cylinders of R85. It does not claim positive polynomial-level cancellation, nor a relative moment for the row-labelled operator (which R84 proves false), nor a full Type II extraction with a growing sieve cutoff until the remaining outer-allocation and density checks are made.

