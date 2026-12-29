# R70: padded well-factorable actual rare-source weights and a weaker single-prime extraction

R68 supplies actual rare-history products occupying almost the whole candidate height, followed by a true-prime residual and a power-rough neighbor. R69 shows quantitatively that replacing the neighbor by a rough composite does not preserve the specified tags anywhere in its genuine forest. We return to genuine prime birth. This note resolves one algebraic restriction on the modulus weights, and reduces the needed analytic input from a two-prime comparison to a one-sided prime AP comparison. It does **not** prove the latter at the required rare mass.

## 1. Exact padded factorability without resampling a history

Use the fixed compensated \(G\) of R67--68. Let \(L=\log X,\ H=\log L\). For a fixed \(\lambda>0\) and fixed integer \(j\), use the actual R67 source families at log-height \(v\), with two-sided deficit of order \(v/\ell_j(v)\), ordinary positive reciprocal lower and positive tilted reciprocal lower, where \(\ell_j(v)=\log^{(j)}v\). For now put \(u=H^2\); we will also consider a much larger \(u=o(L)\).

The band \([u,(1+\epsilon)u]\) on logarithmic height, for fixed \(\epsilon>0\), contains the union \(\mathcal T\) of these actual prime families over the complete dyads within it. In particular
\[
 -C\log q/\ell_j(u)\le G(q)\le-c\log q/\ell_j(u)\quad(q\in\mathcal T),
\]
\[
 M_0=\sum_{q\in\mathcal T}1/q\ge e^{-C u/\ell_j(u)},\qquad
 M_\lambda=\sum_{q\in\mathcal T}e^{-\lambda G(q)}/q
                              \ge e^{c u/\ell_j(u)}.              \tag{1}
\]
Fixed constants can be adjusted for the two band margins. The unweighted reciprocal mass is also \(O_\epsilon(1)\).

Let \(U=(1+\epsilon)u\) and \(K=\lfloor\beta L/u\rfloor\) with \(0<\beta<1\) fixed and \(\beta(1+\epsilon)<1\). Take either \(f(q)=1_{\mathcal T}(q)\) or
\[
     f(q)=1_{\mathcal T}(q)e^{-\lambda G(q)}/T,\qquad
     T=\max_{q\in\mathcal T}e^{-\lambda G(q)}
                                  \le e^{C_\lambda u/\ell_j(u)}.
\]
The first case has \(T=1\). Put \(f(n)=0\) off these primes, and define
\[
                  \lambda_d=f^{*K}(d)/K!,                       \tag{2}
\]
where \(*\) denotes ordinary Dirichlet convolution. Repeated labels are permitted in (2). Precisely, \(\lambda_d=\prod_{q\mid d}f(q)^{v_q(d)}/v_q(d)!\) on the products with \(K\) factors counting multiplicity, and zero elsewhere. Thus \(0\le\lambda_d\le1\). Every contributing product retains actual \(G(d)=\sum_{q\mid d} v_q(d)G(q)\), with
\[
           \beta L-u\le\log d\le\beta(1+\epsilon)L,\qquad
                  G(d)=-\Theta(L/\ell_j(u)).                   \tag{3}
\]
All these integers are six-units; uniformly \(d/\phi(d)=1+o(1)\), since their distinct prime factors are at least \(e^u\). Repetitions do not change this bound. They also do not change the additive cost identity.

**Factorability lemma.** For every fixed positive integer \(m\), the sequence (2) is \(m\)-fold well-factorable, with coefficients 1-bounded in every convolution factor, of level
\[
                          Q=\exp((K+m-1)U).                     \tag{4}
\]
Indeed, given any real \(Q_i\ge1\) with \(\prod_{i=1}^m Q_i=Q\), the numbers \(c_i=\lfloor(\log Q_i)/U\rfloor\) satisfy \(\sum c_i\ge K\). Choose integers \(K_i\le c_i\), \(K_i\ge0\), \(\sum K_i=K\). With \(f^{*0}\) the unit point mass at 1, we have the exact convolution
\[
 \lambda=\frac{\prod_i K_i!}{K!}
                  *_{i=1}^m\left(\frac{f^{*K_i}}{K_i!}\right). \tag{5}
\]
Each convolution factor is 1-bounded by the same multinomial identity as (2), and supported on integers at most \(e^{K_i U}\le Q_i\). The prefactor is at most one and can be incorporated into one factor. This proves the definition for **every** prescribed split. In particular \(m=3\) gives genuine triply well-factorable weights in the sense of Pascadi Definition 1.1. The padding in (4) is \(O_m(u)=o(L)\) on log-height. The tight-support counterexample of R68 is avoided; we do not claim factorability at the unpadded maximum support level.

The exact normalized reciprocal mass is
\[
                 M_\lambda^*:=\sum_d\lambda_d/d
                      =\frac1{K!}\left(\sum_q f(q)/q\right)^K.  \tag{6}
\]
For the tilt, multiplication by \(T^K\) restores its intended actual weights. In the unweighted case the factor \(T^K\) is absent. If desired, almost all of the positive mass (6) is already squarefree: under independent selections with probability proportional to \(f(q)/q\), a repeated label has probability at most \(K^2\max_q(f(q)/q)/(\sum f(q)/q)=o(1)\). Here the normalization by \(T\) cancels; (1), the pointwise \(G\) bracket and \(u=H^2\) give the required bound \(K^2 e^{-u+O(u/\ell_j(u))}=o(1)\). This also holds for the larger band height below. The factorable sequence itself includes repetitions exactly, rather than silently restricting the convolution to squarefree values. By (1) and Stirling, for \(u=H^2\),
\[
 \sum_d\lambda_d/d\ge e^{-C L/\ell_{j+1}(L)}
              \quad\text{in either normalized case},\qquad
 T^K\sum_d\lambda_d/d\ge e^{c L/\ell_{j+1}(L)}
              \quad\text{in the tilted case}.                  \tag{7}
\]
The normalized lower in the tilted case uses the displayed upper for \(T\). The factorial cost \(K\log K=O(L/H)\) is smaller than the exponents in (7). The upper \(\sum f(q)/q=O(1)\) also gives
\[
                M_\lambda^*\le\frac{O(1)^K}{K!}
                                  \le e^{-c_\beta L/H}.         \tag{8}
\]
In particular this positive main is **necessarily below every fixed inverse-logarithmic mass** for the original comparable-height \(H^2\) band, even before any history rarity beyond the number of labels is assessed.

## 2. The single genuine prime comparison would suffice; the free residual need not be prime

The R68 rough stop used a separate free true-prime factor \(r\); a lower requiring both \(r\) and \(dr+2\) prime is sufficient there. For the history-propagation objective itself that requirement on the residual can be dropped. An actual *one-sided, single-prime* estimate sufficient at the present weights is
\[
 \boxed{\quad
 \sum_d\lambda_d
    \#\{p\text{ prime}:X<p\le2X,\ p\equiv1\bmod6,\ p\equiv2\bmod d\}
       \gg \frac X L\sum_d\frac{\lambda_d}{\phi(d)} .
 \quad}                                                        \tag{9}
\]
The lower must be relative to this very same \(\lambda_d\) mass. We prove the following consequence **conditional on (9)**, not (9) itself.

For each contributing \(d\), put \(A=X/d\). By (3), its log-height is a fixed positive fraction of \(L\). At any counted true prime \(p\) the exact residual is the integer \(a=(p-2)/d\), a six-unit in an actual interval contained in \([A/2,2A]\) for large \(X\). The fixed compensated \(G\) has the R55 ordinary integer moment bound, with its stated analytic inputs: for each separately fixed even \(m_0\), the sum of \(|G(a)|^{m_0}\) on such an interval is \(O_{m_0}(A L^{m_0/2})\). (This ordinary integer use was also explicit in R67 following the one-star proof.) Consequently the count of **all ordinary six-unit integers** in that residual interval with \(|G(a)|>L^{3/4}\) is
\[
                 O_{m_0}(A L^{-m_0/4})=o(A/L)
\]
by choosing a fixed \(m_0>4\). No independence or relative prime-conditioned limiting distribution is needed. Multiplication by the nonnegative \(\lambda_d\) and summation discard at most \(o((X/L)\sum_d\lambda_d/d)\) incidences. Thus (9), if given, keeps a relative positive mass of true parents for which \(G(a)=O(L^{3/4})\).

Each is a genuine nonterminal: \(d>1\) and \(a>1\), so \(D(p)=p-2=da\) is composite. The actual bounded shift discrepancy gives
\[
                     G(p)=G(d)+G(a)+O(1).
\]
At \(u=H^2\) the residual bound is \(o(L/\ell_{j+1}(L))\), preserving the negative bracket (3). The fixed higher prime-factor source variant below also has this property. More generally, if supplied tags instead have \(G(q)\le-\delta\log q\) for a fixed \(\delta>0\), a low source of fixed retained log-height fraction \(\beta\) would preserve a fixed deficit \(-\delta\beta L+o(L)\) under (9). The currently constructed R67 iterlog source in (1) has **sublinear**, not fixed-proportional, deficit.

A physical parent is counted by at most \(2^{O(L/u)}\) products \(d\): its entire integer \(p-2\) has at most \((L+O(1))/u\) prime factors from the given band counting multiplicity, and at most the product of one plus their multiplicities, bounded by \(2^{(L+O(1))/u}\), relevant divisors. Thus repetition in the factorable weights does not cause a hidden large labelled multiplicity. In the unweighted case \(\lambda_d\le1\), and the retained weighted incidences divided by this bound yield at least \(X/L\cdot \exp(-C L/\ell_{j+1}(L))\) actual distinct parents, using (7). For the tilt, at every retained incidence
\[
 e^{-\lambda G(p)}
     \ge e^{-O_\lambda(L^{3/4})} e^{-\lambda G(d)}
     \ge e^{-O_\lambda(L^{3/4})} T^K\lambda_d .
\]
After the same multiplicity division, (7) gives a sum of actual \(e^{-\lambda G(p)}\) at least \(X/L\cdot\exp(c' L/\ell_{j+1}(L))\) for fixed \(c'>0\) decreased if needed. These conclusions use the same historical source on the counted prime, not a model replacement of the residual.

This relaxes R68's sufficient two-prime input without treating an integer residual as a prime. It still requires a genuine prime parent \(p\) with the eligible sign. A fixed-residue theorem for \(p\equiv2\bmod d\) without that sign does not automatically supply (9), because the half of primes in the other sign have \(D(p)=p+2\). The fixed modulus-six twist should be included in any actual adaptation.

## 3. The exact analytic range and the smooth-part loss

The primary published preprint contract used here is Pascadi, *On the exponents of distribution of primes and smooth numbers*, [arXiv:2505.00653v2](https://arxiv.org/html/2505.00653v2), Definition 1.1 and Theorem 1.3(i). It bounds the weighted fixed-residue prime discrepancy for triply-well-factorable weights of level at most \(X^{5/8-\varepsilon_0}\), at absolute error \(O_{A,\varepsilon_0,a}(X/L^A)\) for separately fixed \(A,\varepsilon_0>0\). The sequence in (2)--(5) genuinely meets the triply-factorable algebraic condition. With \(\beta(1+\epsilon)<5/8-\varepsilon_0\), it also meets the level condition. But (8) shows that even in this restricted height range the stated error bound is not relative to our actual positive main \(X M_\lambda^*/L\). The level restriction itself excludes the near-full range \(\beta\approx1\).

There is a more concrete reason not to infer that the whole estimate has power-small remainder merely because its ultimate exponential sums save a power, or because the published Dirichlet GRH improves classical small-modulus prime estimates. In Pascadi Proposition 4.4 and its proof, the systems (4.15)--(4.16) concern a convolution with a rough factor above
\[
             z_0=X^{1/H^3}.
\]
The proof explicitly first extracts the \(z_0\)-smooth parts of \(q_2,q_3\), and proceeds to its remaining dispersion sums with \(D\le y_0^2,\ y_0=X^{1/H}\) before the power-saving estimate (4.18). The argument is a refinement of Maynard's triply-factorable proof, not a power-small estimate on every one of the discarded or separately estimated configurations. In the original band \(u=H^2\), **every prime factor of our moduli is below \(z_0\)**. In a polynomial-height convolution factor, its entire modulus is its \(z_0\)-smooth part. Hence the part of that proof with \(D\le y_0^2\) is not the branch carrying our polynomial-height pure-smooth modulus factors. In the Proposition 4.5 prescribed split, for total level a fixed exponent strictly above \(1/2\) but below \(5/8\) with margin, the \(Q_2,Q_3\) ranges are polynomial-size (use its displayed choices of \(Q_i\) and \(N\le X^{3/8}\)). Our factorization (5) can fill these sizes up to a fixed log-height fraction and \(O(u)\), because its total floor slack is at most two slots. They remain pure-smooth factors. One cannot just retain (4.18) and substitute a stronger GRH Siegel--Walfisz input: the prior processing of these completely smooth factors must separately be made relative. We have not proved such an adaptation.

A useful variation removes this particular smooth-factor obstruction. Choose instead \(u=L/H^\alpha\) for fixed \(0<\alpha<1\), using again the actual R67 dyadic families on the whole band \([u,(1+\epsilon)u]\). Then \(K\asymp H^\alpha\to\infty\), \(K\log K=o(H)\), and the padding of (4) remains \(o(L)\). All the selected tags exceed \(z_0\), so polynomial-height convolution factors now have no such nontrivial \(z_0\)-smooth part. All of (1)--(6) still hold; \(\ell_j(u)\asymp\ell_j(L)\) for fixed \(j\), and their normalized mass lower is \(\exp(-C L/\ell_j(L))\) while their restored tilted mass lower is \(\exp(c L/\ell_j(L))\). Condition (9) would imply the same single-prime consequence with this iterlog scale. Here the unavoidable factorial cost alone no longer forces a super-logarithmic rarity. The actual restricted source may nevertheless be far rarer than a fixed log-power. The fixed-error theorem does not establish the needed comparison, and no upgrade of its other sieve, convolution or localizing errors is proved here. Thus this variation identifies a cleaner potential analytic input without claiming a new true-prime extraction.

## 4. A necessary rare scale for genuine fixed-proportion low tags

There is a general quantitative obstruction to hoping that one of these comparable-height factorable families carrying a fixed **linear** negative source automatically falls within a fixed-log absolute theorem. For any fixed \(\delta>0\), let \(\mathcal T_\delta(u)\) be a family of actual primes in the same band with
\[
                            G(q)\le-\delta\log q.
\]
The ordinary prime fixed high moments of the fixed compensated \(G\) imply, for every fixed \(B>0\),
\[
                   \sum_{q\in\mathcal T_\delta(u)}1/q
                                         \ll_{B,\delta,\epsilon}u^{-B}. \tag{10}
\]
Indeed on each complete dyad of log-height \(v\asymp u\) the moment of even order \(2m\) makes the bad prime fraction \(O_{m,\delta}(u^{-m})\), so its reciprocal measure is \(O(u^{-m-1})\). The band has \(O_\epsilon(u)\) dyads, and bounding the partial endpoint dyads by their whole dyads gives (10) with \(m>B\). The hypothesis is the fixed bounded-terminal **compensated** \(G\), not the raw nonzero-slope centered quantity when high terminals are present.

For the normalized factorable weights \(0\le f\le1\) supported on these tags, (6) and (10) give
\[
                   \sum_d\lambda_d/d
                                  \le (C_B u^{-B})^K/K!.       \tag{11}
\]
When the \(K\) tags retain a fixed positive fraction of the log-height, \(K u\asymp L\), and \(u\to\infty,\ K\ge1\), we have \(K\log u\gg H\). For instance if \(u\ge\sqrt L\) this follows from \(\log u\ge H/2\); otherwise \(K\gg\sqrt L\). Hence for every separately fixed \(A\), choosing \(B\) large enough in (11) shows that this normalized positive main is \(o(L^{-A})\). This is an **upper** on the actual normalized mass, not merely the observation that our available lower is too weak. It applies also to high tags with small factorial cost and to the actual power-sparse fixed-linear tag sources from R68. For (1), whose deficit per log-height goes to zero, (10) need not yield that bound and is not asserted.

Thus exact factorability, padding, and large tag heights repair several hypotheses, and (9) removes the free-prime-carrier analytic demand. But a true fixed-linear source assembled this way still intrinsically needs a comparison at a rare mass, or a different source mechanism that avoids imposing fixed-linear deficit individually on these tags. Even in the less ambitious range of current fixed-level large-modulus theorems, arbitrary fixed logarithmic absolute precision alone is not enough. Neither (9) nor an independent \(X^{1-o(1)}\) fixed-proportion actual-prime deficit, nor any new twin endpoint, is proved by this note.

This is a paper argument using the explicitly stated R55/R67 inputs; no Lean proof or independent formal verification of the external distribution theorems is claimed.
