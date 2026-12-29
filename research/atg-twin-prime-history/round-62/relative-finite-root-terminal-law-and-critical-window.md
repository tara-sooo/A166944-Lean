# R62: relative high-terminal visits from finite polynomial-scale roots

Paper consequence of the actual genealogy comparison. We use R55's fixed single-tag transfer (hence the stated Hughes external inputs), the finite-root near-prefix estimates of R61, and classical prime upper sieves. It strengthens the finite-root high-terminal transfer of R61 to a relative **dyadic terminal law** when the root log-height is a fixed multiple of the terminal log-height. In particular the critical moving compensated pressure boundary of R62 can be read back from a boundedly larger, actual finite-root ensemble, rather than only by first taking an infinite-root limit. No independent nonconvergence or new twin-terminal supply is proved.

## 1. Statement

Write \(D(p)=p-2e(p)\) for genuine primes above 3, stop the tree at actual twin endpoints E, and use the actual log-size-biased child transition
\(K(p,q)=v_q(D(p))\log q/\log D(p)\) on nonterminals. Let \(T\subset E\cap[Y,2Y]\) be any actual terminal subset, \(U=\log Y\), and
\[
 m_T=\sum_{t\in T}\frac{\log t}{t},\qquad h_T(p)=\Pr_p(\text{stop in }T).
\]
Fix a constant \(C>1\). There are positive constants \(r_0,r_1\), a fixed \(1/2<\alpha<1\) as in the R55 single-tag transfer, and a sufficiently large fixed \(C_0\) depending on C, such that uniformly for \(T\) and root dyads of lower log-height
\[
                  U+C_0U^\alpha\le v=\log X\le C U
\]
we have
\[
 \boxed{\quad E_{\nu_X}h_T
          =(1+O(U^{-r_1}))\frac{m_T}{U}
                              +O(U^{-2-r_0}).\quad}              \tag{1}
\]
The reciprocal prime probability on \((X,2X]\) is \(\nu_X\). In particular this is a relative result on a genuine terminal cohort of natural mass \(m_T\gg 1/U\); on smaller subsets the indicated additive error is retained. Terminal labels are not produced by the proof.

If \(h_X(t)=E_{\nu_X}\Pr_p(\text{visit }t)\) for an actual terminal t, then stopping is its visit and (1), applied to the positive- and negative-discrepancy subsets of the terminal dyad, gives for some fixed \(r_2>0\)
\[
 \boxed{\quad
   \sum_{t\in E\cap[Y,2Y]}|h_X(t)-1/t|\ll U^{-2-r_2}.
       \quad}                                                    \tag{2}
\]
Here use \(m_T/U=(1+O(1/U))\sum_{t\in T}1/t\), and the elementary twin sieve upper \(\sum_{t\in E\cap[Y,2Y]}1/t\ll U^{-2}\). This is a finite-root absolute l1 estimate on this true terminal subset, at its natural scale, not a statement about an arbitrary single prime with mass exponentially smaller than the error.

## 2. Exact collar source and the one-dyad gain

Let \(v_*=U+C_0U^\alpha+O(1)\) be the first lower endpoint of the translated \(\log2\)-grid (through the requested root dyad) not below \(U+C_0U^\alpha\). We take \(C_0\) large enough that whenever \(v\ge v_*\) is in the stated range, the near-child threshold \(R=\exp(v-2v^\alpha)\) is above \(2Y\) by a gap of at least \(cU^\alpha\) in log-height. All vertices contributing to \(h_T\) have label at least Y. The complete collar of log-heights from \(U-O(1)\) to \(v_*+O(1)\) contains the target terminals. We prove both
\[
 \begin{split}
  \sum_{\substack{p\notin E\\Y<p\le\exp(v_*+O(1))}}
                          h_T(p)\log p/p
                     &\ll U^{-1-r}(1+\log U)^{C'},\\
 E_{\pi_w}[h_T(p)1_{p\notin E}]
                     &\ll U^{-2}(1+\log U)^{C'}
            \quad(U-O(1)\le w\le v_*+O(1)),                    \tag{3}
 \end{split}
\]
where \(r=1-\alpha>0\), \(\pi_w\) is the reciprocal-prime dyad law, and \(C'\) is fixed. Both bounds concern *all actual paths* from these collar roots. The second is stronger for an individual parent dyad than the first collar-summed source bound would give.

For a path with fixed \(j\ge1\) genuine edges ending at \(t\in T\subset[Y,2Y]\), write its cofactors as \(b_i\ge5\) and the signs of its successive parent equations as \(\pm2\). The root is \(p=A t+O(A)\), \(A=\prod_i b_i\). Within the collar its total multiplier, and hence each multiplier, is at most \(\exp(O_C(U^\alpha))\). For each fixed tuple the t variable supports j+2 simultaneous prime forms: t, its genuine partner \(t\pm2\), and all j actual ancestors. The ancestor forms are pairwise nonproportional because each consecutive signed affine composition has nonzero constant term (its last multiplicative magnitude grows after the first nonzero shift). Their normalized intercepts are in \([-1/2,1/2]\), by the geometric multiplier bound, so the genuine terminal-partner form, of intercept \(\pm2\), is also distinct. The fixed-dimensional upper sieve in t on \([Y,2Y]\) gives at most
\[
                         \ll_j Y(1+\log U)^{C_j}/U^{j+2}
\]
possible actual chains, uniformly in the tuple. Indeed coefficients and nonzero pair determinants have log-size \(O_j(U^\alpha+1)\), so the ordinary exceptional-prime inflation is a fixed power of \(\log U\); the variable interval is power-long. No lower for T is needed.

Ignore branch probabilities in this positive upper, counting existence of paths with multiplicity. For the full collar source, the weight \(\log p/p\) of a chain's root is \(O(U/(A Y))\). Summing the harmonic cofactor products without the root-height restriction costs at most \(O_j(U^{\alpha j})\). Thus the j-edge collar source is
\[
                        O_j(U^{-1-jr}(1+\log U)^{C_j}).
\]
For one specified parent dyad \((P,2P]\), \(A\asymp P/Y\) belongs to a fixed-ratio interval (the containing constants are absolute), and the ordinary harmonic count of such ordered j-tuples of integers \(b_i\ge5\) is
\[
       \sum_{A=\prod b_i\asymp P/Y}1/A
                \ll_j (1+\log(3+P/Y))^{j-1}
                \ll_j U^{\alpha(j-1)}.                           \tag{4}
\]
To see this, for each first \(j-1\) tuple sum the last b in its fixed-ratio interval, at cost \(O(1)\), and sum the preceding harmonic variables up to a constant multiple of \(P/Y\). The same bound holds if \(P/Y=O(1)\), and the relevant tuples are absent if the interval is too low. Normalizing original roots by \(O(U/P)\), the contribution is therefore
\(O_j(U^{-2-(j-1)r}(1+\log U)^{C_j})\). No conditional uniformity of the terminal subset is assumed; its prime partner form is used only for an absolute upper.

For paths having any length at least a sufficiently large fixed k, ignore all continuations after the first k steps. Each of those steps still has cofactor \(\le\exp(O_C(U^\alpha))\) if the path eventually reaches T. For fixed k, count the genuine k+1 prime forms in the last variable on each original parent dyad, as in the near-chain upper of R28. The interval at the last variable has log-height \(U+O_k(U^\alpha)\), and the normalized probability of such a k-prefix is at most \(O_k(U^{-kr}(1+\log U)^{C_k})\), overcounting via the existence of such paths. Summing the log-prime weighted mass over the \(O_C(U^\alpha)\) original dyads in the collar costs this additional factor only. Choose a fixed k with kr sufficiently large to absorb both stated errors in (3). The remaining finite j sum proves (3). This simultaneously handles any number of repeated terminal occurrences, because sums of actual path probabilities are bounded by the overcounted path-existence sum, never presumed independent.

In particular the true harmonic source up to the collar cut is
\[
                  \sum_{p<\exp(v_*)} h_T(p)\log p/p
                           =m_T+O(U^{-1-r}(1+\log U)^{C'}).       \tag{5}
\]
Only the target terminals themselves contribute the terminal part \(m_T\); all other nonterminals in that range satisfy (3). Labels below Y have zero reward.

## 3. Relative induction above the collar

Use the same translated grid for all lower dyads of a requested root. Every child of a nonterminal root in a dyad of lower log-height v belongs to a strictly smaller containing grid dyad. Put \(a(v)=E_{\pi_v}h_T\) on the dyads \(v\ge v_*\). Take \(r_0>0\) small compared to \(r=1-\alpha\), and set
\[
                 \widetilde m=m_T+U^{-1-r_0},\qquad
                 A=(1+\delta)\widetilde m/U ,
\]
where \(\delta=U^{-r_1}\) with \(r_1>0\) chosen sufficiently small below. We prove \(a(v)\le A\) by induction above the collar. The initial collar data are (3) and (5).

For the direct far contribution \(q\le R=\exp(v-2v^\alpha)\), the R55 single-tag transfer on the bounded weight \(h_T(q)\log q/v\) gives its actual probability
\[
       \frac{1+O(U^{-\xi})}{v}
               \sum_{q\le R} h_T(q)\log q/q +O_J(U^{-J})
                                                                    \tag{6}
\]
with fixed \(\xi>0\) and arbitrary fixed J. High repeated prime powers are negligible by ordinary integer counting, as all contributing labels are at least Y. The exact log-neighbor normalization and \(q-1\) difference in the positive main are negligible; yet one must retain the additive error uniformly in T. For our desired scale, request J large once. Dyadic summation of the inductive \(a(w)\le A\) and (5) bound (6) above by
\[
     \frac{1+O(U^{-\xi})}{v}
       \{m_T+O(U^{-1-r}(1+\log U)^{C'})+
                                      (v-v_*+O(1))A\}
                    +O(U^{-J}).                                \tag{7}
\]
The ordinary log-prime reciprocal mass per dyad is \(\log2+O(1/U)\); absorb this error in the fixed power saving.

At a root \(v\ge v_*\) a possible true near child \(q>R\) is above \(2Y\). We bound the near contribution using exactly the finite-prefix decomposition of R61, but with the stronger collar data. A path of \(j<m_0\) consecutive short cofactors \(b_i<2v^{100}\) cannot reach T at its last vertex, because the original log gap from T is \(\gg U^\alpha\) whereas its fixed short prefix removes only \(O_{m_0}(\log U)\) log-height. Short sibling subtrees lie below Y and give zero h. A long near exit after a fixed short prefix is bounded by R04(C) with the same logarithmic Hölder order as R61. The lower-child dyad means of h relevant to that calculation are at most
\[
                 A_{\max}\ll \max(A,U^{-2}(1+\log U)^{C'})
                          \ll U^{r_0}(1+\log U)^{C'} A.
\]
Indeed such near child labels are above the target dyad, and either lie in the nonterminal collar controlled by (3) or in the already treated upper grid dyads. We have \(A\ge U^{-2-r_0}\), so the \(A_{\max}^{1-1/\lfloor\log v\rfloor}\) factor in Hölder is at most a fixed constant times \(A_{\max}\), uniformly. As in R61, summing the long-cofactor blocks and fixed prefix harmonic weights costs \(O(U^{\alpha-1}(1+\log U)^{C''}A_{\max})\), which is \(o(A)\) with a positive power saving if \(r_0<r\).

For a far exit after \(j\ge1\) short steps, use the same actual \(j+1\) prime forms in the free cofactor variable as R61; its log-length is at least \(v^\alpha\). Rather than use the pointwise collar dyad maximum, use the **sum** in (5):
\[
       \sum_{q\le R} h_T(q)\log q/q\ll m_T+U A\ll U A .
\]
After multiplying its true last-step factor and normalizing the original roots, the R61 calculation gives \(O(U^{1-2\alpha}(1+\log U)^{C''}A)\), again a power saving. A long enough fixed unfinished short string has arbitrary fixed inverse-log-small probability by the simultaneous prime upper sieve. If a long near exit and a far exit are available at the same vertex, their contributions are bounded separately; hence no side branch with nonzero h is omitted. We conclude that the whole near term above the collar is \(O(U^{-\xi'}A)+O(U^{-J})\), with fixed \(\xi'>0\) by choosing \(r_0<r\) and absorbing fixed powers of \(\log U\).

For (7), \(v_* A\ge(1+\delta)\widetilde m\), while the actual extra source \(O(U^{-1-r}(1+\log U)^{C'})=o(U^{-1-r_0})\). The margin in (7) before relative errors is therefore at least \(\delta\widetilde m/v\), comparable to \(\delta A\) since \(v\le C U\). Choose \(r_1>0\) below \(\xi,\xi',r\) to absorb all relative power errors and take J sufficiently large to absorb absolute errors. The induction \(a(v)\le A\) closes, including the first root dyad above the collar.

For the lower, ignore the whole near contribution. The direct far set contains T, since \(v\ge v_*\) and \(R>2Y\). If \(m_T<U^{-1-r_0}\), the desired lower is supplied by zero and the additive term in (1). Otherwise set \(B=(1-\delta)m_T/U\) and induct on smaller dyads above the collar. All complete grid dyads between \(v_*\) and \(v-2v^\alpha-O(1)\) are in the far sum. Its actual lower from (6) is at least
\[
     (1-O(U^{-\xi}))\,\frac{m_T+
                    (v-v_*-2v^\alpha-O(1))_+B}{v}-O(U^{-J}).
\]
Because \(v_*+2v^\alpha=U+O_C(U^\alpha)\), we have
\(m_T-B(v_*+2v^\alpha+O(1))\ge(\delta-O(U^{-r}))m_T\).
The margin dominates the relative and additive errors with the same choices above, decreasing \(r_1\) if needed. This proves \(a(v)\ge B\) for the considered m_T. Together the bounds give (1), after reducing the final power exponents if necessary. All induction constants are uniform in the actual subset T and the whole stated comparable log-height range. Neither a Hardy–Littlewood terminal lower nor a pointwise terminal-density estimate beyond the ordinary upper sieve is used.

## 4. The critical compensated-pressure terminal window can be measured at \(X=Y^C\)

Return to R62's fixed \(\lambda>0\) pressure \(w(p)=\exp(-\lambda F_{23}(p))\). Its critical compensated sum \(V(Y)\) uses the actual low-terminal boundary excess
\[
 T(Y)=\sum_{t\in E,\ t^+\le Y}(t^{d_Y}-1)/t,\qquad
 d_Y U=\log U+\log\log U,\quad U=\log Y .
\]
The R62 compactness criterion (under its fixed-witness alternative) identifies \(V(Y)\to V_*\) exactly with \(T(Y)\to0\). We now identify that same T(Y) with a **finite real root observable** at any fixed polynomially larger scale \(X=Y^C\), \(C>1\). Let \(\mathsf t\) be the actual stopping terminal of a size-biased path from a reciprocal-law prime root in \((X,2X]\). Then
\[
 \boxed{\quad
              T(Y)=E_{\nu_{Y^C},\,K}
                  [(\mathsf t^{d_Y}-1)1_{\{\mathsf t^+\le Y\}}]
                         +o(1).\quad}                            \tag{8}
\]
The expectation is over the true initial prime law and the real path kernel, with both endpoints of a terminal pair included or excluded together. In particular this is not a weighted surrogate terminal law or a root/terminal independent sampling.

First handle terminal log-heights \(u=\log t\in[U/2,U]\). Apply (2) in consecutive ratio-two dyads (taking exact subsets at the cutoff). The one fixed root has log-height \(C U\) within the range of (1) for each such terminal dyad, since the ratio of root to terminal log-height lies between C and \(2C+o(1)\), bounded away from 1. The weight in a dyad of lower log-height u is at most \(\exp(d_Y(u+O(1)))\). The resulting absolute weighted TV cost is
\[
     \ll U^{-2-r_2}\sum_{\substack{\text{dyads}\\U/2-O(1)\le u\le U}}
                      \exp(d_Y(u+O(1)))
     \ll U^{-2-r_2}\frac{e^{d_Y U}}{d_Y}
     \ll U^{-r_2},
\]
since \(e^{d_Y U}=U\log U\). This proof does not divide an absolute TV estimate by a terminal mass; dyadic terminal precision is already on the sharper natural scale.

For terminal log-heights below \(U/2\), write \(u_0=(C U)^{1/2}\). The weight on the lowest segment \(0\le\log t\le u_0\) is \(O(e^{d_Yu_0}-1)=o(1)\), both for the finite-root probability law and the finite harmonic terminal mass. On the rest up to \(U/2\) the actual finite-root upper of R61 gives \(\Pr(\log\mathsf t>s)\ll1/s\) for \(s\ge u_0\), continuing to the moving threshold \(e^s\); the ordinary harmonic terminal tail obeys the same bound by the twin upper sieve. For either measure, the positive weight summed over this low terminal segment is bounded by the lowest contribution plus
\[
        O\left(d_Y\int_{u_0}^{U/2}\frac{e^{d_Ys}}s\,ds\right)
           =O\left(d_Y\log U+\frac{e^{d_Y U/2}}U\right)=o(1).
\]
Here use \(e^{d_Ys}\le e\) up to \(s=1/d_Y\), and the elementary exponential endpoint bound on the remaining integral after substituting \(d_Ys\). The argument is an upper on the truncated positive weight (integrating the unrestricted tail can only increase it); no exchange with an unproved high-root tail convergence is required. This proves (8).

Consequently critical compensated-pressure nonconvergence, when the fixed witness contraction holds, is equivalent to a nonvanishing limsup of the positive finite-root mean in (8). The observable can even be restricted to the critical terminal window
\[
              U-A_Y/d_Y <\log \mathsf t\le U,\qquad
              A_Y=\sqrt{\log U}\longrightarrow\infty
\]
without changing it by more than o(1): the ordinary terminal integral bounds the excluded middle part by \(O(e^{-A_Y})+o(1)\), and (8)'s dyadic error argument applies to that same excluded subset. Thus an alternative way to seek the missing positive signal is to measure this actual finite-root mean on polynomially related prime scales. It remains a **conditional** characterization of the missing signal, not a lower for it. A theorem about high-tail occupation which presupposes significant actual terminal mass cannot establish positivity of (8) on its own.

## 5. A conditional original-root population from critical boundary excess

For completeness (1) also relates a given actual high terminal supply to original root counts rather than just to an annealed path frequency. If an actual root prime \(p\in(Y^C,2Y^C]\) has even one literal terminal occurrence t with \(\log t\asymp U\), its path-prefix probability is at least a fixed positive constant depending on C, by the R25/R56 elementary path-log comparison: \(\log t/\log p\asymp1/C\) and all ancestors at this height have negligible relative signed log distortion. Hence the probability that a root contains a target terminal from such a window is comparable, up to fixed constants, to the actual averaged path hit probability. No growing multiplicity enhancement is hidden here.

Specifically if the critical boundary excess is \(\ge\delta>0\) on a sequence, by (8) and the same cutoff which retains only \(\log t>U-A/d_Y\) with fixed sufficiently large A, this genuine near-cut window has finite-root visit probability \(\gg_\delta 1/(U\log U)\), using the bound \(t^{d_Y}-1\le U\log U\). It follows that at \(X=Y^C\) at least \(\gg_{\delta,C}X/(L^2\log L)\) actual roots contain at least one such terminal (\(L=\log X\)); in fact this follows from the averaged path lower even without the pointwise reverse inequality.

On those actual roots the literal high terminal mass for any fixed lower cutoff \(Y_0\) eventually exceeds \(L/(2C)\), since such a terminal itself has that log-height. Fix \(Y_0\) sufficiently large so the R56 slope \(b_{Y_0}<1/(4C)\). With \(F=F_{23}\), \(a_{Y_0}=c_F/(1-b_{Y_0})\), the compensated centered G of R56 has all fixed high moments on the true prime population, without assuming E finite. Thus outside an arbitrary fixed inverse-log-small fraction,
\[
 F(p)=a_{Y_0}(\log p-B_{Y_0}(p))+o(L).
\]
Take the exceptional set smaller than the supplied root cohort (use fixed high moments and a fixed fractional-error threshold). The above literal high-terminal mass then gives \(F(p)\le(c_F-\epsilon)L\) with a fixed positive \(\epsilon\) depending on C and \(c_F\), on a population of order at least \(X/(L^2\log L)\) along the same sequence. This is a true conditional original-root deficit supply from a real critical terminal-window excess, not a derivation of that excess.

**Status.** The local finite-root terminal estimate at natural relative scale, and its critical weighted readout (8), are the new comparison. The near-collar gain uses actual terminal partner primality and restriction of the multiplier product to the real parent dyad; no fixed-lineage TV approximation alone gave this. Both the critical pressure signal and the resulting root population remain conditional on real positive terminal-boundary excess. Neither the absolute tail upper nor this sharper relative terminal law creates any new terminal labels.
