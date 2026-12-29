# R63: literal terminal-leaf tail from finite roots and its entropy scale

Paper continuation of R61–62's actual finite-root terminal law. In this note \(N(p)\) is the **literal total terminal leaf count** of the complete actual stopped tree (every occurrence counts). The weight \(c^{N(p)}\) considered in the lead's R63 classical argument does not use the following external analytic inputs. Our comparison of ordinary prime roots and log-size-biased paths does use the stated Hughes/R21/R55 inputs, R28 limiting occupation, and R22 quenched first-passage estimates. Neither the comparison nor the weight identities below assume a finite unweighted terminal palette or supply new true terminal labels.

## 1. Extending the finite-root high-dyad law to a polynomial log-height ratio

Fix \(0<\gamma<1\). In R62 notation, let \(T\subset E\cap[Y,2Y]\) be any actual terminal subset, \(U=\log Y\), \(m=\sum_{t\in T}\log t/t\). We extend its finite-root local law to
\[
        U+C_0U^\alpha\le v=\log X\le L,\qquad U\ge L^\gamma,
\]
where \(\alpha\in(1/2,1)\) is the same fixed R55 one-tag transfer exponent and \(C_0\) is a sufficiently large fixed constant. In applications take \(v=L\); the auxiliary \(L\) bounds all grid heights in the induction. There are fixed positive \(r_0,r_1\), depending at most on the fixed inputs and \(\gamma\), such that in this whole range
\[
 E_{\nu_X}h_T(p)
     =(1+O(U^{-r_1}))m/U+O(U^{-2-r_0}),\qquad
 h_T(p)=\Pr_p(\text{stop in }T).                                \tag{1}
\]
In particular the finite-root terminal distribution satisfies
\[
       \sum_{t\in E\cap[Y,2Y]}
                      |h_X(t)-1/t|\ll U^{-2-r_2}                 \tag{2}
\]
for some fixed \(r_2>0\), where \(h_X(t)=E_{\nu_X}\Pr_p(\text{stop at }t)\). These are genuine relative natural-scale estimates for existing high terminal cohorts, not pointwise estimates for an individual mass far below the displayed error.

Here are the modifications needed in R62; the polynomially growing ratio \(v/U\) is genuinely allowed, so we cannot use its earlier constant induction barrier without change. Keep its collar estimates, with its fixed collar endpoint \(v_*=U+C_0U^\alpha+O(1)\) on the translated grid. The collar total source is \(m+O(U^{-1-r}(1+\log U)^C)\), \(r=1-\alpha>0\); the nonterminal mean in any individual collar dyad is \(O(U^{-2}(1+\log U)^C)\). These are identical to R62 (3)--(5). The large threshold \(R=\exp(v-2v^\alpha)\) is above \(2Y\) with a wide log-gap at \(v_*\) and remains so, since \(v-2v^\alpha\) increases thereafter. Thus no genuine target terminal is a near child of an upper-grid root.

Put \(\widetilde m=m+U^{-1-r_0}\) with \(r_0>0\) sufficiently small. Use the increasing upper barrier and decreasing lower barrier
\[
 A(v)=\frac{(1+\delta)\widetilde m}{U}
                  \exp\{K(U^{-r_1}-v^{-r_1})\},\qquad
 B(v)=\frac{(1-\delta)m}{U}
                  \exp\{-K(U^{-r_1}-v^{-r_1})\},\qquad
 \delta=U^{-r_1}.                                                 \tag{3}
\]
Here K is fixed, \(r_0<1-\alpha\), and \(r_1>0\) is smaller than every power-saving exponent used below, also smaller than \(\gamma\). The upper proof uses a fixed additive floor supplied by \(\widetilde m/U\ge U^{-2-r_0}\), the lower uses only \(m\ge U^{-1-r_0}\) (otherwise its desired lower follows from zero and the additive error).

Use R62's direct single-tag far transfer at every grid dyad with the exact same bounded h reward, and the same conditional near-prefix estimates. All smaller dyads in the induction now have upper at most \(A(v)\) if they are above the collar. In the long-near-cofactor moment estimate, \(A(v)^{-1/\lfloor\log v\rfloor}=O(1)\) uniformly since \(v\ge U\) and the additive floor is a fixed inverse U power. A short prefix removes at most \(O_m(\log v)\) log-height and all its sibling factors are below \(Y\): indeed \(U\ge L^\gamma\gg\log L\). Repeated prime powers of contributing high labels are exponentially negligible in U, even after normalization by \(v\le L\le U^{1/\gamma}\). Thus all R61/R62 short- and long-cofactor estimates continue uniformly in the present range, with fixed moment and prefix orders. A terminal exit after a short prefix is impossible above \(v_*\).

For a long near exit with \(v\le2v_*\), the possible collar child means are at most \(O(U^{r_0}(1+\log U)^C A(v))\) and are paid by the relative \(v^{\alpha-1}\) cofactor-moment factor, exactly as in R62. For \(v\ge2v_*\), every near child already lies above the collar (because \(v-2v^\alpha>v_*\) for large U); no collar loss is then needed. A far exit after one or more short steps has the same fixed multifold sieve and total source upper \(O(m+v A(v))=O(v A(v))\). Thus above the collar the near error is \(O(v^{-\xi'} A(v))+O(v^{-J})\) for some fixed positive \(\xi'\), uniformly, after absorbing fixed logarithms and choosing large fixed J. All h-recurrences here keep the genuine exact child factors, not an independent prefix law.

For the original far part the uniform relative transfer bounds the upper main by
\[
 (1+O(v^{-\xi}))\,\frac{m+O(U^{-1-r}(1+\log U)^C)
                    +\int_{v_*}^{v} A(w)\,dw}{v}+O(v^{-J}),
\]
with harmless ordinary-grid errors \(O(A(v)/U)\). The latter are smaller than \(A(v)v^{-r_1}\) since \(U\ge v^\gamma\), \(r_1<\gamma\). In the lower direction ignore the near part and use the main at least \(m+\int_{v_*}^{v-2v^\alpha-O(1)} B(w)\,dw\), the integral being zero if the endpoint precedes \(v_*\), with the same relative/additive errors and endpoint tolerances.

For \(v\le4v_*\) the margins of R62 remain sufficient: \(v_*+2v^\alpha=U+O(U^\alpha)\), while \(\delta\gg U^{\alpha-1}\) and all relative errors; the exponential factors in (3) only increase the upper and decrease the lower. More explicitly \(v_* A(v)\ge m+\delta\widetilde m+U^{-1-r_0}/2+O(U^{-1-r}(1+\log U)^C)\), and \(m-B(v)(v_*+2v^\alpha+O(1))\ge m(\delta-O(U^{\alpha-1}))\). Delimiters at the first complete grid dyad cost only \(O(1)\).

For \(v\ge4v_*\), the interval \([v/2,3v/4]\) lies both inside the upper integration and below the far cutoff. On that interval the exponential in A loses a factor \(1-cK v^{-r_1}\) relative to A(v), while B gains a factor \(1+cK v^{-r_1}\) relative to B(v), for large heights. This provides an **additional margin** of order \(K v^{1-r_1} A(v)\) (or \(K v^{1-r_1}B(v)\)) in the integrated recurrence. It absorbs all the now height-dependent relative errors, additive errors after the floor, and the omitted \(O(v^\alpha)\) lower-integration tail, because \(r_1<1-\alpha\). In the upper direction the collar source is no larger than \(v_* A(v)\), as already checked. In the lower direction \(m\ge v_* B(v)\). These facts close both inductions for every grid dyad up to the original root, with fixed constants. Thus (3) proves (1). The derivation of (2) by the positive and negative terminal discrepancy subsets is exactly R62: the dyadic terminal harmonic mass is \(O(U^{-2})\) by the actual twin upper sieve.

## 2. Literal high-terminal leaf count on moving heights

Let \(t^+\) be the upper endpoint of the actual terminal pair containing t. For the total literal leaf count \(N(p)\), let
\[
                   N_{>Y}(p)=\sum_{t\in E,\ t^+>Y}N_t(p)
\]
count occurrences of true terminal leaves above the paired cutoff. The pointwise prefix probability/log comparison of R25/R56 gives, for each high terminal t,
\[
         \Pr_p(\text{stop at }t)
          =\frac{N_t(p)\log t}{\log p}
                    \bigl(1+O(1/(t\log t))\bigr).
\]
It is a relative estimate also when no such label occurs, since the disjoint occurrence-path probabilities sum; every multiplicity is preserved. Combine it with (2) over all terminal dyads of log-height between U and \(L-O(L^\alpha)\), for the original root dyad \((X,2X]\), \(L=\log X\). On all these dyads (1) is applicable with \(U_{\rm dyad}\ge L^\gamma-O(1)\) whenever the chosen cutoff \(U=\log Y\ge L^\gamma\) (decrease \(\gamma\) by a fixed factor to handle the endpoint cells). Dividing its terminal l1 error by \(\log t\) and summing dyads costs \(O(U^{-2-r_2})\), since \(\sum_{u\ge U}u^{-3-r_2}\ll U^{-2-r_2}\). The exact pair subset at the first cutoff cell is permitted in (1).

The remaining top band of labels with \(\log t>L-O(L^\alpha)\) is paid without any relative endpoint claim. The absolute finite-root high-terminal estimate of R61 at this top cutoff is \(O(1/L)\) for the average path mass. Each such leaf has log-height comparable to L, so its average literal count is \(O(1/L)\) too. The ordinary reference harmonic log-weighted terminal tail there or beyond the root cutoff has \(\sum1/(t\log t)\ll L^{-2}\) by the elementary two-form sieve. In replacing \(\log p\) by \(L\), the error on the whole high mass is \(O(U^{-2})\), since \(E h_{>Y}\ll1/U\) by R61. The pointwise path-log distortion is exponentially small in U. Consequently
\[
 \boxed{\quad
 E_{\nu_X} N_{>Y}(p)
      =L\sum_{t\in E,\ t^+>Y}\frac1{t\log t}
                   +O\left(L U^{-2-r_3}+\frac1L\right),
             \qquad L^\gamma\le U\le L ,\quad}                  \tag{4}
\]
for some fixed \(r_3>0\) (decrease \(r_2\) if needed). For cutoffs inside the top band the same result follows directly from the stated top-tail estimates. This is an average of the literal multiplicity on finite true roots, not of the number of distinct visited labels in one path, and it remains a relative-natural-scale result if the displayed actual terminal sum has its natural order \(1/U^2\). On much sparser palettes the additive error is retained.

A useful unconditional-on-E-size consequence already follows from the upper part of (4): whenever \(U=\sqrt L\,g(L)\le L\), with \(g(L)\to\infty\),
\[
            \nu_X\{p:N_{>e^U}(p)>0\}\ll 1/g(L)^2+1/L=o(1).
\]
Thus on almost every actual prime root there is **no literal terminal leaf** above this moving height, not merely a small tail on one random path. At the scale \(U\asymp\sqrt L\) the upper permits a number of such leaves of order one in expectation. A matching positive mean would require actual terminal reciprocal-log tail mass at that scale. This does not infer new endpoints from an upper on the typical largest leaf.

## 3. Total leaf slope and its true high-tail contribution

The complete literal leaf count \(N\) extends additively to integers coprime to six, satisfies \(N(p)=N(D(p))\) on all actual primes (terminal endpoints each have N=1), and obeys \(N(p)\ll\log p\) by the elementary true-tree bound. Standard R04 therefore gives a fixed slope \(c_N\) and ordinary prime normal order. It is positive since \(N\ge N_7\), the true occurrence count of the known terminal 7 whose positive slope follows from the earlier genuine marked-label argument.

Write \(c_t\) for the actual literal occurrence slopes of the terminal labels. Their sum converges, and
\[
                         c_N=\sum_{t\in E}c_t .                   \tag{5}
\]
Indeed truncate the terminal set at a fixed numerical height Y; finite sums have their individual normal orders and R25's literal occurrence slopes. For every root the normalized count in the complement is at most \(C/\log Y\) by the pointwise path-log comparison and the fact that disjoint terminal path probabilities sum to at most one. Thus the full slope is the limit of the truncated slopes, justifying the exchange. In fact R28's true terminal l1 comparison, divided by the label log-height, and R25's path distortion give the sharper tail
\[
 \sum_{t\in E,\ t^+>Y}c_t
        =\sum_{t\in E,\ t^+>Y}\frac1{t\log t}
              +O((\log Y)^{-2-r_4}(1+\log\log Y)^C).             \tag{6}
\]
To verify it, on each terminal dyad use R28's uniform terminal-subset estimate and \(c_t=\lambda(t)/\log t(1+O(1/(t\log t)))\), then sum dyads. The paired-cut boundary is an allowed terminal subset. This explains quantitatively why the ordinary slope is dominated by the existing smaller true terminal labels; a positive slope alone cannot certify any high new labels.

## 4. Exact leaf entropy and ordinary concentration

There is also a literal path-entropy expression for the difficulty of forcing \(N=o(\log p)\). For a fixed true root let the finite probability distribution \(\{\pi_w\}\) index its actual leaf **occurrences**, with each \(\pi_w\) the path-prefix probability of that occurrence, including multiplicities. Let
\[
                         S(p)=-\sum_w\pi_w\log\pi_w .
\]
By the exact prefix product, if t denotes the actual terminal label eventually hit,
\[
 S(p)=\log\log p
        - E_p[\log\log t]
        + \sum_{q\notin E}P_p(\text{visit }q)
                                  \log\frac{\log D(q)}{\log q}.   \tag{7}
\]
For a fixed actual label q a path visits at most one of its occurrences, so the last sum uses precisely the actual visit probability. Its large-label tail is uniformly absolutely \(O(1/(Y\log Y))\) by geometric descent on each path. It is important not to replace the middle expectation by the log of an artificial mean terminal label.

The average and convergence in probability of the entropy correction can be made explicit. R21 gives total variation convergence to the full limiting actual terminal law \(\lambda\) with fixed inverse-log error, and R22 gives quenched convergence for bounded terminal rewards and for a specified existing-label visit indicator (the latter is first exit at that label's cutoff). The unbounded reward \(\log\log t\) is uniformly integrable here. Indeed its upper-tail integral uses the actual tail probability \(\Pr(\log t>s)\). For \(s\le L^\gamma\) the annealed R21 TV law gives \(O(1/s)+O(L^{-b})\) by R28's terminal tail, and for \(L^\gamma\le s\le L+O(1)\) the finite-root R61 absolute estimate gives \(O_\gamma(1/s)\). Thus beyond any fixed \(U_0\) the integral
\(\int_{U_0}^{L+O(1)}s^{-1}\Pr(\log t>s)\,ds\)
is \(O(1/U_0)+o(1)\). The cutoff boundary term has the same vanishing size as \(U_0\to\infty\). This verifies uniform integrability; the same annealed bound controls the quenched tail in probability by Markov. Truncate the bounded terminal rewards and the last sum of (7) at fixed labels and apply the stated quenched convergence. Removing the truncations by these uniform tail bounds proves
\[
 S(p)-\log L\ \longrightarrow\
        -C_{\rm ent}\quad\hbox{in probability on the ordinary prime dyad},
\]
and also in mean, where the finite constant is
\[
 C_{\rm ent}=\sum_{t\in E}\lambda(t)\log\log t
               -\sum_{q\notin E}\rho(q)
                                      \log\frac{\log D(q)}{\log q}. \tag{8}
\]
This is the entropy of the literal conditional leaf distribution, rather than entropy of the residue graph. In particular \(S(p)\le\log N(p)\) forces a positive linear leaf lower on typical actual roots, compatible with (5). A rare family with \(N(p)=o(L)\) would have to move the entropy substantially below its usual \(\log L\) scale. Fixed-distribution positive variance or path convergence does not supply such an entropy tail.

## 5. The remaining independent low-leaf supply

There is a deterministic whole-frontier implication even simpler than the internal label compensation. For every root p and every cutoff Y, the path probability of stopping at a terminal of upper endpoint at most Y satisfies
\[
     P_p(\text{terminal pair}\le Y)
             \ll \frac{N(p)\log Y}{\log p}.                       \tag{9}
\]
Indeed each such literal leaf has path probability at most \(C\log Y/\log p\) by the uniformly bounded prefix distortion, and there are at most N(p) of them. Thus a family with \(N(p)=o(\log p)\) immediately has near-total actual high-terminal path mass for any fixed Y, or for a sufficiently slowly growing moving Y. In particular if the actual terminal palette were finite, (9) gives a pointwise positive linear lower on all sufficiently large roots. This is consistent with the lead's terminal-fugacity pressure and zero-fugacity abscissa theorem, not an independent positive supply.

One must not infer low N from finding one low-count path, or from the typical control of the maximum terminal height in §2. The latter is an *upper* on high leaves, which is compatible with every terminal being bounded. The new (4)--(6) estimates explicitly retain the actual high-terminal reciprocal-log mass; they would propagate a significant new terminal supply to literal count averages, but cannot create it when that arithmetic mass is absent. The earlier R58 deep-branch construction can be used for the centered leaf count under finite E (or the corresponding fixed high-terminal compensated zero-slope count without finiteness), giving genuine moderate negative deficits and the R59 selection budget. It does not produce \(N=o(L)\). At fixed small fugacity \(c\), a proof of a larger weighted prime exponent would still need a genuine low-leaf root supply beyond those moderate deficits; merely tilting the conditional path cloud of R60 pays the full actual leaf penalty.

**Status.** The extended finite-root relative terminal law and (4) give an arithmetic tail estimate for the **whole literal leaf count** at moving cutoffs, with the typical upper scale \(\log(\max\text{ leaf})\lesssim\sqrt{\log X}\) in the stated probabilistic sense. The entropy correction (7)--(8) is close to a constant on ordinary roots. All these results hold without assuming the terminal palette finite (with their stated external inputs). No independent lower of roots with \(N=o(L)\), nor a true new terminal, is obtained.
