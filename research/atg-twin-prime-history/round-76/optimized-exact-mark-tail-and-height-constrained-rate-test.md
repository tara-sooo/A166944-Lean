# R76: an optimized exact-mark moderate tail and a height-constrained rate test

R75's exact marked-set comparison transfers arbitrary signed tests on the actual low-height high-charge labels at fixed inverse-logarithmic rare precision. We optimize the choice of the number of genuine marked prime subtrees, their local fluctuation cost, and the exclusion order. This gives an actual moderate-deficit lower approaching the Gaussian energy constant for the available pin-height fraction. We then identify the genuine charge-table information required to surpass this scale or break the known linear-pin rate in the independent compound Bernoulli model. The fixed-linear model test is not a transfer of such a power-rare event to actual primes.

## 1. The exact-event budget with only a short exclusion tail

Put \(L=\log X,\ H=\log L\). Fix the actual compensated zero-slope \(G\) of R55--75, with the nondegenerate limiting Gaussian for \(G(q)/\sqrt{\log q}\) of variance \(\sigma_G^2>0\). Its moment and local shift assertions and the R58 binary construction have their stated external analytic inputs. Fix an actual prime population \(P\) on which the low-pin comparison of R75 tensor, *relative-law-of-low-high-charge-mark-set.md*, equation (2) holds, with a fixed available **pin-height reservation** \(\kappa>0\). Concretely, the comparison is for squarefree products \(h\) of the selected actual marks with \(h\le X^\kappa\), at most \(o(H)\) factors, and logarithmically bounded signed coefficients; its error is relative \(\delta_L\) times the absolute Euler coefficient mass plus \(O_A(L^{-A})\) for independently fixed desired \(A\). In its genuine applications \(\delta_L H^B\to0\) for any separately fixed \(B\).

For example, on the unconditioned actual reciprocal prime dyad, R73 growing-marker transfer equation (1) permits any fixed \(\kappa<1\) and up to a sufficiently small fixed multiple of \(H\) factors. On an arbitrary rare prescribed sub-half base modulus weight of fixed exponent \(\theta<1/2\), the actual GRH calculation gives this comparison on the normalized parent incidences for \(\theta+\kappa<1/2\) (and with the original roughness if one includes its separately justified margin as in R75 Section 3). On the R74 genuine inverse-log-rare factorizable beyond-half rough population use only the strictly available low-pin reservation of that note and R75, not arbitrary rare arrays above half. We require also the same actual per-modulus positive residual upper used in R75 Section 5 (the R74 raw absolute-moment bound in the unrestricted case, or its stated rough-population variant). An arbitrary further selection of prime rows is not silently inserted into these comparisons. An optional lower rough label cutoff \(Y\) is allowed if \(\log Y=o(L\log H/H)\) and the relevant comparison remains valid.

Choose an actual high-charge mark set
\[
 {\cal J}=\{q\text{ prime}:Y<q\le Q_0,\ |G(q)|>b_0\sqrt{L/H}\},
 \qquad \log Q_0\le C_0 L\log H/H
\]
for fixed \(b_0>0,C_0<\infty\) chosen below. As in R75, each marked label has actual independent-model probability \(p_q=1/(q-1)\). We record the slightly sharper bound
\[
                         \Lambda=\sum_{q\in{\cal J}}p_q
                                  =O(1+\log\log H).            \tag{1}
\]
Indeed below \(\exp(L/H)\) the second harmonic moment \(\sum G(q)^2/q\ll L/H\) pays the threshold, and above that height the ordinary prime reciprocal difference is at most
\(\log(\log Q_0/(L/H))+O(1)=O(1+\log\log H)\). Small bounded changes \(1/q\) to \(1/(q-1)\) are harmless. Every marked prime satisfies \(\log q\gg_G\sqrt{L/H}\), so \(\sum p_q^2=o(1)\).

Let \({\cal T}\subset{\cal J}\) be a prescribed negative actual palette. Fix a growing integer \(m\asymp H/\log H\), and take the particular exact event
\[
                  E=\{M(b)\subset{\cal T},\ |M(b)|=m\},
           \qquad M(b)=\{q\in{\cal J}:q\mid b\}
\]
on the actual tested cofactor \(b\); in the unconditioned case \(b=D(p)\). The independent event on \(B=\{q:\text{Bernoulli}(p_q)\text{ hits}\}\) is the same. This event **also excludes every other high-charge mark in** \({\cal J}\).

There is no need for the global count truncation of R75 for this specified event. In the exact-set Bonferroni argument, sum only over the selected subsets \(S\subset{\cal T}\), \(|S|=m\). Choose an even exclusion order \(j_0\) a sufficiently large constant times \(1+\log\log H\), rather than of order \(H/\log H\). The two consecutive Bonferroni polynomials, after imposing \(S\subset M\), are pointwise brackets for the exact event at every actual integer. They have coefficient bound \(2^{m+j_0}=L^{o(1)}\) and prime-factor degree at most \(m+j_0=(1+o(1))m\). More precisely, putting \(I=\Pr(B\in E)\) and \(p_S=\prod_{q\in S}p_q\), their absolute Euler coefficient mass is at most \(e^{2\Lambda+O(1)}I\), and their difference of independent expectations is at most
\[
                         e^{\Lambda+O(1)} I\Lambda^{j_0}/j_0! .
\]
These are R75's finite exact-set inequalities (4),(5), without a count-tail step, since all \(S\) already have fixed size \(m\). By (1), \(j_0=C(1+\log\log H)+O(1)\) with large fixed \(C\) makes the gap \(o(I)\); Stirling gives an arbitrarily small fixed inverse power of \(\log H\), which pays the \(e^\Lambda\) factor. This is **relative** accuracy for the fixed event, not a claimed absolute \(L^{-A}\) gap from truncation. The actual additive \(L^{-A}\) error comes separately from the true low-pin comparison. Consequently whenever
\[
               Q_0^{m+j_0}\le X^\kappa ,\qquad I\ge L^{-B_0}
\]
for fixed \(B_0\), selecting the actual comparison precision \(A>B_0\) proves
\[
                         \Pr_P(M(b)\in E)=(1+o(1))I.           \tag{2}
\]
This use of a much shorter exclusion tail leaves virtually all of the pinned log-height for the selected negative palette.

As in R75 Section 5, the same-event residual \(a=b/\prod_{q\in M(b)}q\) is not an independent draw. On each selected \(S\), apply the positive raw absolute moment for the true parent with actual new modulus \(d h_S,\ h_S=\prod_{q\in S}q\), keeping \(h_S\mid b\) and dropping the absence of the other marks for a positive upper. Then sum over \(S\), using \(\sum_{S\subset{\cal T},|S|=m}p_S\le e^{\Lambda+O(1)} I\), and normalize by (2). The result, exactly as R75 (8),(9), is
\[
            E_P[A(a)^r\mid E]\ll_r e^{\Lambda+O(1)} L^{r/2},
                 \qquad A(a)=\sum_q v_q(a)|G(q)|,              \tag{3}
\]
for each fixed even \(r\) in the unrestricted case and the stated rough raw bound case. When the smaller rough-cutoff variant of R75 incurs an extra poly-\(H\) factor, include that factor here. All moduli retain a fixed slack below total exponent one; no individual prime lower for \(d h_S\) is needed beyond half if its aggregate comparison supplied (2). The factor \(e^\Lambda\) is only poly-\(\log H\) by (1). A fixed sufficiently large \(r\) gives \(A(a)\le\sqrt L H^{1/4}=o(\sqrt{L H})\) on a relative \(1-o(1)\) portion of \(E\), even with the optional extra poly-\(H\) cost. Repeated copies of selected labels beyond the first remain included in this actual residual charge. Thus a negative sum over the distinct exact marks gives the same signed deficit to \(o(\sqrt{L H})\) on the genuine cofactor, not merely on one marked subset.

## 2. Optimize the R58 binary palette and attain the Gaussian energy constant

Fix any target rarity exponent \(B>0\) and desired constant margin \(\omega>0\). Fix \(\kappa'<\kappa\), \(B'<B\) sufficiently close to their respective upper values. We will prove, on the actual population in Section 1,
\[
 \boxed{\quad
  \Pr_P\{G(b)\le -(1-\omega)
                      \sqrt{2\sigma_G^2\kappa B\, L H}\}
                  \gg L^{-B}.
 \quad}                                                        \tag{4}
\]
The conclusion is for the additional signed term \(G(b)\) on the specified actual incidences. If an already selected source \(d\) is present, then \(G(p)=G(d)+G(b)+O(1)\) at its genuine nonterminal, so (4) is an extra actual deficit there. The shape below forces such a nonterminal. The constant \(\kappa\) means a strictly available reservation, not an endpoint of a distribution theorem.

First refine the constant in the existing R58 smaller-depth binary construction. At the bottom use the fixed interval \([-(t+1),-t]\) in units of \(\sqrt{\log q}\), for a large fixed \(t>0\). Its positive limiting Gaussian probability, and hence an eventual genuine dyadic lower fraction \(b_0(t)\) (say half that probability), satisfies
\[
                -\log b_0(t)=t^2/(2\sigma_G^2)+O(t+\log(t+2)).
\]
In the R58 selected binary tree, take its fixed residual-window parameter \(\epsilon>0\) sufficiently small. At a prime dyad of log-height \(v\), for any power-of-two bottom multiplicity \(K'\le\gamma_0\log v\) in the proved range, the actual reciprocal fraction lower has
\[
    b_{K'}\ge \exp(-C_t K'),\qquad
                     C_t=-\log b_0(t)+C_\epsilon,              \tag{5}
\]
where \(C_\epsilon\) is independent of \(t\). This follows directly from R58 equation (8): its binary recurrence costs \(-\log c_3-2\log\delta_j\) with \(\delta_j=\epsilon/(j+1)^2\), and that cost divided by \(2^j\) is summable. Its one-node residual constant and its positive coefficient \(c_3\) were fixed before the requested accuracy and independently of the bottom Gaussian interval. The transfer accuracy can be fixed after the finite choices \(t,\epsilon\). We will use only \(K'=O(\log H)=o(\log v)\), safely below the proved worst depth.

Similarly its actual path-height product bounds give each bottom log-height at least \((1-O(\epsilon))v/K'\) for large \(v\). The proof of R58 (4) bounds all literal unselected residual charges by \(O_G(\sqrt\epsilon\sqrt{K'v})\), with bounded shift errors \(O(K')=o(\sqrt{K'v})\). Consequently the negative charge on this genuine binary family has the sharper usable coefficient
\[
                  G(q)\le -g_t\sqrt{K'v},\qquad
      g_t=t(1-O(\epsilon))-O_G(\sqrt\epsilon)>0,                \tag{6}
\]
and also \(|G(q)|\ll_{t,G}\sqrt{K'v}\). To obtain its desired energy efficiency, first choose \(\epsilon\) small and then \(t\) sufficiently large fixed. Equations (5),(6) give \(g_t^2/C_t\) as close from below to \(2\sigma_G^2\) as desired: the fixed \(C_\epsilon\) and residual constant have negligible effect compared with \(t^2\) as \(t\) increases. No growing Gaussian tail assertion is being used; the interval probability is from the fixed limiting Gaussian at that particular fixed \(t\).

Now choose a sufficiently large fixed \(A_0\) and put
\[
 K'=2^{\lfloor\log_2(A_0\log H)\rfloor},\qquad
 m=\left\lfloor\frac{B' H}{C_t K'}\right\rfloor,\qquad
                         v_0=\frac{\kappa' L}{m}.
\]
Thus \(K'\asymp A_0\log H,\ m\asymp H/\log H,\ v_0\asymp L\log H/H\), with fixed constants, and
\[
                          mK'/H\longrightarrow B'/C_t .
\]
Choose a fixed narrow width factor \(1+\epsilon'\) so that \((1+\epsilon')\kappa'<\kappa\). Use the actual R58 families (5),(6) on all complete dyads of log-height \(v\in[v_0,(1+\epsilon')v_0]\) as the single negative palette \({\cal T}\). These actual labels satisfy (6) with \(v_0\) in the lower deficit magnitude. Their reciprocal harmonic intensity obeys
\[
                          M=\sum_{q\in{\cal T}}p_q
                                   \gg_{\epsilon'} e^{-C_t K'}. \tag{7}
\]
This follows by summing the positive dyadic fraction over the whole fixed log-height band. The labels are above \(Y\) in the stated rough-cutoff scope. Their charges of size at least \(g_t\sqrt{K'v_0}\asymp\sqrt L\,\log H/\sqrt H\) exceed the mark threshold in Section 1. Set \(Q_0=\exp((1+\epsilon')v_0+O(1))\) and use the full high-charge mark set \({\cal J}\) of Section 1. This respects its fixed \(C_0\) log-height bound. The low-pin reservation holds because
\[
             (m+j_0)\log Q_0
                       \le(1+o(1))(1+\epsilon')\kappa'L<\kappa L .
\]

In the independent law take the exact event of \(m\) distinct marks in \({\cal T}\) and no other mark in \({\cal J}\). Its probability satisfies
\[
 \begin{split}
 I&\ge e^{-\Lambda-O(1)}\sum_{\substack{S\subset{\cal T}\\ |S|=m}}p_S\\
  &\ge e^{-\Lambda-O(1)}(1-o(1)) M^m/m!.
 \end{split}
\]
The collision deletion for the last bound costs \(o(1)\) relatively, since \(m^2\max_{q\in{\cal T}}p_q/M=o(1)\) by (7) and \(\log q\ge v_0\gg H\). Consequently
\[
              -\log I\le C_t m K'+m\log m+O_{\epsilon'}(m)+O(\Lambda).
\]
The first term is \(B'H+o(H)\). Since \(K'\ge\frac12 A_0\log H\), the second term divided by \(H\) can be made arbitrarily small relative to the fixed gap \(B-B'\) by choosing \(A_0\) sufficiently large, after \(t,\epsilon,B'\) are fixed. All other terms are \(o(H)\). Hence \(I\ge L^{-B+\omega_0}\) for some fixed \(\omega_0>0\). Equation (2) transfers this exact event with the same logarithmic rarity; choose its allowed fixed additive precision larger than \(B\).

Every successful actual marked set then has signed sum at most
\[
             -m g_t\sqrt{K'v_0}
                =-g_t\sqrt{\kappa' mK' L}
                =-\left(g_t\sqrt{\kappa' B'/C_t}+o(1)\right)
                                                               \sqrt{L H}.
\]
Use the same-event residual (3) to lose only \(o(\sqrt{LH})\) on relative \(1-o(1)\) of those genuine rows. The choices of \(\kappa',B'\) close to \(\kappa,B\) and \(g_t^2/C_t\) close to \(2\sigma_G^2\) now prove (4). All constants, including the large bottom Gaussian threshold \(t\), binary-window parameter, and required comparison precision, are fixed before \(X\) grows. The gain over the previous order-of-magnitude R75 construction is the nearly Gaussian **energy coefficient** at the permitted marked height and the chosen inverse-log rarity, rather than a new order of deviation. In particular (4) does not prove a Gaussian upper matching that coefficient.

## 3. What would improve the order inside the ordinary compound Bernoulli model?

There are two distinct optimization scales. For the inverse-logarithmic rare scale, consider any exact event of \(m\) distinct negative marks in a comparable-height palette \({\cal T}\) of minimum log-height \(v\), all of charge magnitude at most \(C g\sqrt v\), and with harmonic mass \(M=\sum_{q\in{\cal T}}p_q\le1\). Even before asking for absence of other marks its probability is at most \(M^m/m!\). Thus a probability at least \(L^{-B}\) requires
\[
                m(-\log M+\log m-1)\le B H .
\]
The selected mark height constraint gives \(mv\le\kappa L\). Its negative deficit squared is at most \(C^2\kappa L\,m g^2\). In particular if that palette has
\[
                    g^2\ll -\log M+\log m+1                    \tag{8}
\]
uniformly, its event cannot yield more than \(O_B(\sqrt{L H})\) of negative deficit at inverse-log rarity (including bounded \(m\); the displayed budget implies \(m=O_B(H)\)). For the specifically constructed R58 binary-shape palettes, the upper shape fraction in R58 (9), as well as the lower (5), gives \(-\log M\asymp_{t,\epsilon} K'\) and \(g^2\asymp_{t,\epsilon}K'\), up to fixed-width dyadic-band factors. Thus (8) holds for those fixed-parameter shapes. The choice in Section 2 essentially saturates the favorable efficiency constant of their Gaussian bottom. This is not a distributional upper on arbitrary actual negative labels.

Conversely a concrete new positive input that would improve that order within this exact-mark mechanism is an actual palette of increasing-height true labels with \(-G(q)\asymp g\sqrt v\) satisfying
\[
   mv\le\kappa' L,\qquad
   m(-\log M+\log m)\le B'H,\qquad
   m g^2/H\longrightarrow\infty,\qquad
   m^2\max_{q\in{\cal T}}p_q/M=o(1),                           \tag{9}
\]
with \(mv\asymp L\), the same mark window and a small strict degree/height reservation as in Section 1. Here \(B'<B,\ \kappa'<\kappa\), and the negligible degree of the exclusion tail must fit the pinned product budget. This supplies a genuinely super-\(\sqrt{LH}\) negative exact mark event at inverse-log rarity by the same collision bound, fixed comparison and same-event residual estimate, since its selected deficit is \(m g\sqrt v\) and the residual cost remains \(o(\sqrt{LH})\). Conditions (9) pinpoint the required *actual supragaussian efficiency*: enough negative charge per \(-\log M+\log m\) cost, not merely a better arithmetic approximation to the old nonnegative model. The R58 fixed-window families give a bounded ratio in (8); existing R67 sublinear rare lower alone does not assert the better efficiency at this local window and rarity. We do not rule out actual palettes satisfying (9).

## 4. The fixed-linear ordinary model and its genuine tag-rate obstruction

For fixed-linear deficit the pertinent ordinary model is a **height-constrained** compound Bernoulli sum, not an untruncated exponential weight. Let an independent subset of actual prime labels have \(B_q\in\{0,1\}\) with probabilities \(p_q=1/(q-1)\), and define
\[
            Z_-=\sum_q g_q B_q,\quad g_q=(-G(q))_+,\qquad
            V_B=\sum_q(\log q)B_q,\qquad 0\le g_q\le a_0\log q .
\]
The last inequality is the fixed compensated nonnegative-cost structure of \(G\). Only \(V_B\le\kappa L\) gives a physically admissible marked-height event for the chosen reservation. Without it, a large Euler-product moment may arise from mark products greater than the parent itself.

Here is a quantitative necessary actual-charge-table condition for this model to beat the existing linear-pin rate. Suppose for every fixed \(s>0\) the actual reciprocal mass of the permitted labels in dyads of log-height \(v\) with \(g_q\ge s\log q\) obeys
\[
                  M_v(s)\le \exp\{-(\rho_0 s-o(1))v\}          \tag{13}
\]
for a constant \(\rho_0>0\) and the relevant increasing dyads. For the supplied R68 fixed-linear families of known rates, and fixed finitely many cheap R67 iterlog families, this holds with \(\rho_0=1/a_0\): each R68 family has the actual count upper of its specific adaptive known-terminal-pin construction and \(g_q=(\delta_r+o(1))\log q\); the cheap families eventually lie below any fixed \(s\). We do not assert (13) with this slope for the whole prime charge table.

Fix \(s_0>0\). In an event with \(V_B\le\kappa L\), the labels with \(g_q<s_0\log q\) contribute at most \(\kappa s_0L\) to \(Z_-\). Fix \(0<\lambda<\rho_0\). Divide \([s_0,a_0]\) into finitely many ratio bins of sufficiently small fixed width \(\Delta_s\), using lower endpoints \(s_i\). Choose \(\Delta_s\) so that \(\lambda(s_i+\Delta_s)<\rho_0 s_i\) with a uniform positive margin. The upper (13) then implies
\[
         \sum_{q:\,g_q\ge s_0\log q} p_q e^{\lambda g_q}=O(1),
\]
uniformly in the upper label cutoff, by summing the finitely many bins and geometrically converging dyads. Any finite initial labels contribute a fixed finite constant. Consequently the ordinary independent-product exponential upper on these high-ratio marks and Markov give
\[
 \Pr\{Z_-\ge\delta L,\ V_B\le\kappa L\}
          \le O(1)\exp\{-\lambda(\delta-\kappa s_0)L\}.           \tag{14}
\]
Taking fixed \(\lambda\) approaching \(\rho_0\) and \(s_0\) approaching zero shows that its leading rarity exponent cannot be smaller than \(\rho_0\delta\). This applies also to the signed deficit, which requires at least as much total negative charge. In particular the ordinary model assembled only from the currently supplied linear-pin rate families plus the cheap sublinear ones cannot beat the leading exponent \(\delta/a_0\) by using a different arrangement of their mark probabilities, even before arithmetic extraction.

There is a matching explicit direction identifying what new source efficiency could improve such a model. Suppose actual negative labels in a dyad of log-height \(v\) have \(g_q\ge s v\) and reciprocal mass \(M_v\ge\exp(-I v+o(v))\), with fixed \(0<s\le a_0,\ I<1\). Choose \(H\ll v=o(L)\) in its supplied range and \(m=\lceil\delta L/(s v)\rceil\) with \(\delta/s<\kappa\) by fixed margin. The exact event of these \(m\) distinct marks and no others, in a prime-tag universe of polynomially bounded heights, has
\[
             V_B\le\kappa L,\quad Z_-\ge\delta L,\quad
             \Pr(E)\ge \exp\{- (I/s)\delta L+o(L)\}.             \tag{15}
\]
Here the maximum atom is \(O(e^{-v})\), so \(m^2\max p_q/M_v=o(1)\); the factorial loss \(m\log m=o(L)\); the total reciprocal prime mass in the whole universe is \(O(H)\), so excluding all other marks costs \(e^{-O(H)}\). Each selected mark is of negative charge and its dyad log-height is at most \(v+O(1)\). This is a purely positive fixture in the exact independent model. If \(I/s<1/a_0\), it improves the existing linear-pin rate **in that model**. Such a model gain at a fixed slope cannot be inferred simply from the existing supplied rates: by (14), it requires failure of their analogue (13) in the actual charge table. In particular for a proposed model rate less than \(\rho_0\delta\), the finite-bin contrapositive of (14) forces a fixed \(s_i>0\) and arbitrarily high actual dyads with better reciprocal intensity than rate \(\rho_0 s_i\) (by a fixed rate margin along a subsequence if the uniform \(o(1)\) version of (13) fails). This is a concrete actual fixed-proportion charge-distribution input, not a growing number of individually sublinear deficits.

The exact marked comparison used in Sections 1--2 is proved only at fixed inverse-logarithmic rare precision. It does **not** transfer (15), whose probability is generally power-small, and the necessary condition (13)--(14) is a model analysis, not an upper on the full actual prime tail. Near-full selectors of R73--74 retaining generic residuals do not change this charge-table issue; in particular they do not supply independently better fixed-proportion individual labels.

**Status.** The positive result (4) optimizes the actual marked moderate lower to approach the Gaussian energy coefficient for any strictly available pinned height and any fixed rarity exponent. The efficiency criterion (8)--(9) describes an actual high-charge palette that would improve its order. At genuine fixed-linear deficit, (14)--(15) identify the true dyadic label-rate information on which the height-constrained ordinary model depends, and the necessity of a different arithmetic input to transfer those power-rare events. No independent fixed-proportion low-history mass at natural twin density or new terminal supply is proved.
