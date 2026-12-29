# R66: a whole-forest single-large-terminal law and the signed linear lower tail

This is a paper result on the genuine stopped prime genealogy, using the stated R55 marked-factor/Hughes input, the R04 cofactor upper moments, and the finite-root R61--63 terminal comparison. It strengthens the localization of R56 from a fixed compensated cut to a moving cut and proves that two *literal* sufficiently high terminal leaves on the same tree are negligible at the natural \(1/\log X\) probability scale. We then compare the actual prime and integer **one-sided lower tails**, not Gaussian approximations to them. Neither the resulting signed comparison nor the joint lower-tail formula supplies independent new terminal mass.

## 1. Setup and moving compensated fourth moment

Write \(P_X=(X,2X]\cap\mathbb P\), \(A_X=(X,2X]\cap\{n:(n,6)=1\}\), with their uniform probability laws. In intermediate dyads use the reciprocal prime law \(\pi_v\) on \((e^v,2e^v]\); its harmonic mass \(Z_v=(\log2)/v+O(v^{-2})\). Let \(E\) be the actual terminal primes, \(D(p)=p-2e(p)\) for their fixed sign \(e(p)=\pm1\bmod6\). The tree stops at an actual terminal; at any other root it returns every prime factor of its actual D, with literal multiplicity. For integers in \(A_X\) take the forest of all prime factor occurrences. Let \(L=\log X\), \(H=\log L\).

Let \(W\) be any fixed real nonnegative completely additive genealogy observable satisfying the R55 bounds \(|W(p)|\ll\log p\), \(W(p)-W(D(p))=O(1)\), \(|W(t)|=O(1)\) on all genuine terminals \(t\). Assume its slope \(c_W>0\). Examples \(F_{23}\), total leaf count N, and the lower charge Q all have positive slope by the earlier results. The same proof applies to a fixed finite list of such W.

For \(Y=e^U\), write \(B_U(p)=\sum_{t^+>Y} N_t(p)\log t\), counting all genuine high terminal leaf occurrences and using the paired cutoff \(t^+=\max(t,D(t))\). Extend completely additively. R56 gives \(0\le b_U=c_{B_U}\ll U^{-1}\); indeed this follows from the actual terminal tail law, without assuming finitely many terminals. Set
\[
   a_U=\frac{c_W}{1-b_U},\qquad
   G_U=W-a_U(\log-B_U).
\]
These functions (as U varies above a fixed sufficiently large threshold) have zero logarithmic slope, uniformly \(|G_U(p)|\ll\log p\) and \(G_U(p)-G_U(D(p))=O(1)\). On a terminal above the paired cutoff \(G_U=W=O(1)\); at a lower terminal its value is \(O(\log p)\). Both partners are assigned together. The uniform pointwise bound on \(B_U\) follows from the path-log comparison of R56, and its exact shift equality on a nonterminal follows from the literal branch rule. Uniformity here is for the full additive function at every height, not merely its current values in the root dyad.

**Fourth-moment lemma.** There is a fixed \(\gamma>0\), sufficiently small depending on the fixed analytic inputs, such that with \(U=L^{1-\gamma}\),
\[
 \boxed{\quad
     E_{P_X}|G_U|^4+E_{A_X}|G_U|^4\ll_W L U^2 .
     \quad}                                                       \tag{1}
\]
The constant is independent of the moving U and of any later event threshold. In fact a uniformly bounded power-saving margin in the proof gives the same bound for every \(U\ge L^{1-\gamma}\), \(U\le L\).

Here is the proof, since the terminal values in this moving family are not uniformly bounded as required by the unmodified R55 Gaussian theorem. By R54 charge §1,
\[
                         E_{\pi_v}|G_U|^2\ll_\eta v^{1+\eta}
                                                                  \tag{2}
\]
for every fixed \(\eta>0\), uniformly in U. That induction uses only a uniform logarithmic pointwise bound, a uniform shift error, and the R04 first-moment estimate. The latter's constants are uniform under those bounds by its Fourier-cutoff proof (R04 normal-order §§2--3); the slope of our \(G_U\) is zero. In particular no terminal boundedness is needed for (2). Fix, say, \(\eta=1/16\).

Use R55 transfer with k=4 and \(\alpha_4=1-1/[100(4+1)]\), \(R_v=e^{v-2v^{\alpha_4}}\). Let
\[
  V_4(v)=\sum_{5\le q\le e^v,\ q\ {\rm prime}} |G_U(q)|^4/q .
\]
Suppose all earlier dyads have fourth moment at most \(M w^3\), where \(M\ge1\). This is the sole inductive upper used for error terms, even when we later improve the diagonal. The mixed harmonic sums are uniformly bounded:
\[
 \begin{split}
 \sum_{q\le e^v}|G_U(q)|/q&\ll v^{(1+\eta)/2},\\
 \sum |G_U(q)|^2/q&\ll v^{1+\eta},\\
 \sum |G_U(q)|^3/q&\ll M^{1/2}v^{2+\eta/2}.
 \end{split}                                                     \tag{3}
\]
These follow from (2), Hölder within each actual smaller dyad for the third moment, and summation with reciprocal mass \(Z_w\asymp 1/w\). Bounded initial scales are harmless. The quantity \(V_4(v)\ll M v^3\) as well.

Expand \(T(p)^4\) for \(T(p)=\sum_{q\mid D(p),q\le R_v}G_U(q)\), one copy per distinct prime. The single-prime block in R55 transfer (1) is at most \(V_4(v)+O(v^{-\tau} V_4(v)+1)\), replacing \(1/(q-1)\) by \(1/q\) using the convergent uniform pointwise series. The mixed blocks on the product range of (1) are bounded by (3): the \(3+1\) term is \(O(M^{1/2}v^{5/2+\eta})\), all the other nontrivial partitions are \(O(v^{2+2\eta})\); all relative and inverse-log additive errors there are smaller. The product-boundary upper of R55 transfer (3), with m=4, is \(O(v^{-\tau'} V_4(v)+v^{-J})\) for a fixed \(\tau'>0\) and arbitrarily fixed J. This proves
\[
                      E_{\pi_v} T^4\le V_4(v)+O(M v^{3-\xi_0})    \tag{4}
\]
with \(\xi_0>0\) fixed. No independence of true siblings is assumed.

We next bound the extra almost-full child on nonterminals, adapting the proof of R55 transfer (5) rather than invoking it with a nonuniform terminal constant. Its long-cofactor estimate uses the actual R04(C) moment of prime parents \(bq\pm2\), the lower-dyad fourth-moment bound \(M v^3\), and the uniform pointwise \(|G_U(q)|^4\ll v^4\). The interpolation factor \(v^{(4-3)/\lfloor\log v\rfloor}\) is bounded; summing the \(O(v^{\alpha_4})\) cofactor dyads and fixed short-prefix harmonic costs gives \(O(M v^{3-(1-\alpha_4)}H_v^C)\), \(H_v=1+\log v\). The far exits after one or more short steps in that same proof cost \(O(v^{1-2\alpha_4}H_v^C V_4(v))\), again a saving. A fixed sufficiently long short prefix is negligible by the simultaneous prime-form upper sieve. In the early-terminal case after j>=1 short steps, use its actual terminal partner as an extra distinct prime form: the relevant probability is \(O(v^{-j-1}H_v^C)\). Even the crude \(|G_U(q)|^4\ll v^4\) costs at most \(O(v^2 H_v^C)=o(v^3)\) here. This is why no uniform bound on all low terminal values is needed at the present crude exponent 3. Local increments along the fixed short prefix cost \(O(H_v)\) in norm, by the same genuine branching and pointwise small-cofactor bound. Repeated factors have uniformly bounded fourth norm by R55 transfer §4 (using the convergent prime-power series and the uniform \(|G_U(q)|\ll\log q\)). Thus on nonterminals the fourth moment of the difference from T is \(O(M v^{3-\xi_1})\) for some fixed \(\xi_1>0\).

Minkowski with (4), followed by expansion of the fourth power and \(V_4(v)\ll M v^3\), gives the useful uniform estimate
\[
 E_{\pi_v}\big[|G_U|^4 1_{p\notin E}\big]
                   \le V_4(v)+O(M v^{3-\xi}),                    \tag{5}
\]
for a fixed \(\xi>0\) taken small enough, independent of U and M. At the root terminal itself the elementary twin upper yields \(\pi_v(E)\ll1/v\); its fourth contribution is \(O(v^3)\) in all cases, but only \(O(1)\) if \(v>U+4\). It is crucial to keep this root term separate from the early-terminal prefix terms in (5).

First bootstrap the crude bound \(E_{\pi_v}|G_U|^4\le M v^3\) uniformly in U: the inductive diagonal is at most \(M v^3/3+O(M v^2+1)\), by dyads and \(Z_w=(\log2)/w+O(w^{-2})\); (5) has a power-saving error. Take the starting height sufficiently large independently of U,M, then M large enough to absorb the \(O(v^3)\) root terminal source and the bounded initial heights. This gives the crude upper at every height and hence the uniform (5).

Now take \(U_*=U+4+O(1)\) at the grid boundary, so all dyads beyond \(U_*\) have bounded terminal reward. Improve the target to \(M v U_*^2\) above that height, retaining the crude \(M w^3\) below it. Using the improved induction in the diagonal alone,
\[
 \begin{split}
 V_4(v)&\le M\left\{\frac{U_*^3}{3}
                         +(v-U_*)U_*^2\right\}+O(M v^2+1)\\
       &=M v U_*^2-\frac23 M U_*^3+O(M v^2+1).
 \end{split}                                                     \tag{6}
\]
The quadrature remainder follows immediately from summing the \(O(w^{-2})\) reciprocal errors against \(M w^3\) below \(U_*\) and \(M w U_*^2\) above it (the latter sum costs \(O(M U_*^2\log(v/U_*))=O(M v^2)\)). The fixed endpoints/partial dyads cost no more. All non-diagonal errors in (5) can still be paid by the original crude bound, and the root terminal error above \(U_*\) is \(O(1)\).

Choose \(\gamma>0\) sufficiently small that \(3\gamma<\xi\) and \(3\gamma<1\). On every dyad up to \(v=L+O(1)\) with \(U\ge L^{1-\gamma}\), the errors \(O(M v^{3-\xi}+M v^2+1)=o(M U_*^3)\) are absorbed by the strict negative margin in (6). Thus the improved induction closes with the **same fixed M**, including at its first dyad above \(U_*\); no \(1/\epsilon\) loss of constants is made when \(U=\epsilon L\). This proves the prime part of (1) (uniform root expectation is at most a fixed multiple of reciprocal expectation). The uniformity of (5) in M also follows from (3), where powers of M in mixed terms are at most one.

For integers, expand the fourth power of the distinct-prime additive sum and take the absolute positive upper on its mixed blocks. The probability that an actual product d divides a unit integer in the dyad is \(O(1/d)\), uniformly for \(d\le2X\), and zero otherwise. Thus its single-prime block is at most a constant times \(V_4(L+O(1))\ll L U^2\), and mixed terms are bounded as in (3), by \(O(L^{5/2+\eta}+L^{2+2\eta})=o(LU^2)\) for our sufficiently small \(\gamma\). The prime-power repeated part again has uniformly bounded fourth norm: expand its absolute fourth power over prime powers and sum the convergent least-common-multiple series with \(|G_U(q)|\ll\log q\). This proves (1) on the uniform integer population too. Only a fixed moment order four has been used.

## 2. Two genuine high leaves on the same tree

We now choose the moving exponent \(\gamma>0\) smaller if necessary, and throughout this section put \(U=L^{1-\gamma}\). Write
\[
        m_U(n)=\sum_{t\in E,\ t^+>e^U} N_t(n),\qquad
        K_U(n)=m_U(n)(m_U(n)-1).
\]
Here two occurrences of the same terminal label are two leaves; K counts distinct **occurrences**, in ordered pairs. The R56 literal/path comparison gives \(m_U(p)\ll\log p/U\) for all actual roots at or above the high cutoff. Indeed each high leaf has path probability \((\log t/\log p)(1+O(e^{-U}/U))\), and all literal leaf-path events are disjoint. Below \(U-O(1)\) the count is zero. For integers the same pointwise bound follows by complete additivity and summing the prime-factor log-heights. In particular \(m_U\ll L^\gamma\), \(K_U\ll L^{2\gamma}\) throughout the trees at hand.

R61's finite-root absolute high-terminal law gives, uniformly on all root dyads of height \(w\in[U-O(1),L+O(1)]\),
\[
         E_{\pi_w}m_U\ll w/U^2,\qquad
         \sum_{q\le e^v}m_U(q)/q\ll v/U^2\le C L^{-1+2\gamma}.    \tag{7}
\]
For dyads within \(O(1)\) of the cutoff the same bound follows from the twin upper, or directly from R61's lower endpoint convention. For all larger dyads apply its first inequality, with a fixed exponent below \(1-\gamma\), then the pointwise path-log comparison. The harmonic sum follows by dyads, \(Z_w\asymp1/w\). This estimate is for real prime subtrees, not independent terminal draws.

Every genuine nonterminal satisfies
\[
 K_U(p)=\sum_{\text{child occurrences }q}K_U(q)+S_U(p),\qquad
 S_U(p)=\sum_{\text{distinct child occurrences }q,r}m_U(q)m_U(r).
                                                                  \tag{8}
\]
The sum is ordered and includes equal labels at different occurrences. At a terminal K and S are zero. We prove a uniform upper on the actual cross-branch source S. Repeated high child powers \(q^j\mid D(p)\), \(q\ge e^U-2,\ j\ge2\), cost probability \(O(v e^{-U})\) by ordinary integer multiples; each D has at most a bounded number of preimages. Even multiplying by \(O(L^{2\gamma})\) is negligible. For distinct q,r with \(qr\le R_v=e^{v-2v^{\alpha_2}}\), \(\alpha_2=1-1/[100(2+1)]\), apply R55 transfer (1) with the actual nonnegative tag \(2m_U(q)m_U(r)\) on their product. Its polynomial height bound is uniform. By (7) the interior source is \(O(L^{-2+4\gamma})+O(L^{-J})\). For \(qr>R_v\), use R55 transfer (2) with the smaller (nonlargest) factor q fixed, allowing the larger factor to exceed \(R_v\); its expected tuple count is \(O(v^{\alpha_2-1}H_v^C/q)\). Multiply by \(m_U(q)\), the bound \(m_U(r)\ll L^\gamma\), and sum (7). The result is
\[
     O(L^{-1+3\gamma-(1-\gamma)(1-\alpha_2)}H^C).
\]
Consequently, writing \(r=1-\alpha_2>0\), and choosing \(\gamma<r/50\), one has
\[
                       E_{\pi_v} S_U(p)\ll L^{-1-r/2}             \tag{9}
\]
at all contributing dyads, after absorbing logarithms. This is a true two-sibling estimate; in particular a single rare terminal root does not contribute it.

We transfer (9) through all genuine possible ancestors. Let \(U_0=U-O(1)\) be just below the first contributing dyad, and put
\[
                 A(v)=C_0 L^{-1-\delta}(v/U_0)^2,\qquad
                 \delta=r/4.
\]
Below the cutoff K vanishes. Induct on the same translated log2-grid as R61. The direct far sum of the first term of (8), for distinct child labels below \(R_v\), is at most
\[
          (1+O(v^{-\tau}))\sum_{q\le R_v} K_U(q)/q+O(L^{-J}).
\]
Use R55 transfer (1) with one tag (its cutoff permits the present smaller \(R_v\)); denominators \(q-1\) differ negligibly since K vanishes below \(e^{U_0}\). Restore repeated occurrences at exponential cost as above. On the smaller dyads the harmonic sum is at most
\[
                  \int_{U_0}^v A(w)\,\frac{dw}{w}
                        +o(A(v))\le (1/2+o(1))A(v).             \tag{10}
\]
The dyadic quadrature errors are uniform since \(U_0\to\infty\).

For clarity the near part of (8) must not simply be bounded by an unconditional one-lineage TV error. A genuine child \(q>R_v\) has other factors of total product at most \(3e^{2v^{\alpha_2}}\), which is below \(e^U-2\) for large X since \(\gamma<r\). Those other subtrees have zero \(m_U,K_U\). Thus any such near step has the exact identity \(K_U(p)=K_U(q)\), and no cross-branch source. Follow short (cofactor \(<2v^{100}\)) near steps at most a sufficiently large fixed number j, using this same cutoff \(R_v\) throughout. If the prefix first terminates at a true terminal, K there is zero. At an unfinished long enough fixed prefix use the upper sieve on its distinct true affine prime forms, giving probability \(O(v^{-j}H_v^{C_j})\) before multiplication by \(O(L^{2\gamma})\); choose j large enough to make this \(o(L^{-1-\delta})\).

For a long near exit after a short prefix, use the R61/R04(C) cofactor-moment proof applied to the nonnegative bounded reward K. Its sup norm is \(O(L^{2\gamma})\), and its inductive dyadic mean is at most \(A(v)\ge C L^{-1-\delta}\). Thus the Hölder interpolation factor
\((L^{2\gamma}/A(v))^{1/\lfloor\log v\rfloor}\) is uniformly bounded. Summing the \(O(v^{\alpha_2})\) cofactor dyads and the fixed short-prefix harmonic weights gives \(O(v^{\alpha_2-1}H_v^C A(v))=o(A(v))\), exactly as in R61, now without any early terminal source.

When a positive-length short prefix ends at a nonterminal with only far children, use (8) there. For a specified far descendant child q, the fixed ancestor forms are genuinely prime affine forms in its free cofactor (of log-length at least \(v^{\alpha_2}\)); the R61 upper after normalization gives \(O(v^{1-2\alpha_2}H_v^C\sum K_U(q)/q)=o(A(v))\) by (10). This is the unweighted variant of that estimate: the normalization is \(O(v/e^v)\) and there is no \(\log q/v\) path factor, so the sum is the plain reciprocal harmonic sum in (10). The powers repeated at these fixed prefix exits can again be discarded by ordinary integer counting at the actual shorter interval, with exponentially small cost after summing the prefix harmonic factors.

Finally pay the cross source \(S_U\) at the last vertex of such a short prefix. For each fixed sequence of short cofactors/signs, the original root is an injective affine function of the current prime with total multiplier \(B_*\), and its current interval is contained in a bounded number of dyads at scale \(e^v/B_*\). Drop primality of the previous ancestors and apply (9) on these current prime dyads. The normalized cost is \(O(L^{-1-r/2}/B_*)\); summing over the fixed short prefix costs only \(H_v^{O(j)}\). This is \(o(L^{-1-\delta})\). The cross source of the original root itself has the same saving by (9). This handles **all** exits and every literal side branch, without postulating independence of near histories.

These estimates and (10) prove the induction \(E_{\pi_v}K_U\le A(v)\) with a fixed constant. At the original height this is \(O(L^{-1-\delta+2\gamma})\). In the integer forest, the direct same-factor K terms are bounded by a constant times the harmonic sum (10) through \(\log(2X)\), and the distinct-factor cross terms by \(O((L/U^2)^2)=O(L^{-2+4\gamma})\) using (7) and the integer divisibility bound. High repeated prime powers in the original integer factorization also have exponentially small cost. Passing from reciprocal to uniform prime expectation by the bounded density factor is sufficient for these upper estimates. Thus for some fixed \(\delta_1>0\),
\[
 \boxed{\quad
      \Pr_{P_X}(m_U\ge2)+\Pr_{A_X}(m_U\ge2)
                   \ll L^{-1-\delta_1}.
       \quad}                                                     \tag{11}
\]
It follows directly from \(K_U\ge2\) on the event. The two leaves, if present, may be equal labels, siblings or distant descendants; all are covered. No upper bound from a single independent random lineage would give (11).

## 3. Actual macroscopic terminal count in the two populations

Fix \(0<a<1\), uniformly on any compact subinterval of \((0,1)\). Put \(T_a=\{t\in E:t>X^a\}\), and write \(m_a(n)=\sum_{t\in T_a}N_t(n)\). Let
\[
                   t_X=\frac{|E\cap P_X|}{|P_X|}.
\]
Using the finite-root local law of R62, we claim for a fixed \(\delta_2>0\)
\[
 \boxed{\begin{split}
 E_{P_X} m_a &= t_X+L\sum_{\substack{t\in E\\ X^a<t\le X}}
                          \frac1{t\log t}+O(L^{-1-\delta_2}),\\
 E_{A_X} m_a &=      L\sum_{\substack{t\in E\\ X^a<t\le X}}
                          \frac1{t\log t}+O(L^{-1-\delta_2}).
 \end{split}}                                                      \tag{12}
\]
The uniformity in a on compacts will be used at moving thresholds \(a\pm L^{-\zeta}\). Changing the cutoff to the paired \(t^+\) changes at most a boundary pair; the same estimates apply using exact target subsets, and their explicit harmonic main terms differ exponentially little.

Here are the details, including the top collar and the integer harmonic comparison. For each actual target dyad \(T\subset E\cap(e^u,2e^u]\) with \(a L-O(1)\le u\le L+O(1)\), the R62 estimate (1)--(2), together with the uniform literal path-log relation, gives for root dyads \(v\ge u+C_0u^\alpha\), \(v\le L+O(1)\),
\[
 E_{\pi_v}\sum_{t\in T}N_t(p)
       =\frac vu\sum_{t\in T}1/t+O(L^{-2-r_0})                    \tag{13}
\]
with a fixed \(r_0>0\), shrinking exponents if needed. Here \(\log t=u+O(1)\), \(\log p=v+O(1)\), and \(v/u\) is bounded, so the log-ratio and dyadic reference changes cost \(O(L^{-3})\). R62's local collar one-dyad upper (3) also gives
\[
   E_{\pi_v}\big[1_{p\notin E}\sum_{t\in T}N_t(p)\big]
                        \ll L^{-2}H^C
           \quad(u-O(1)\le v\le u+C_0u^\alpha+O(1)).              \tag{14}
\]
This uses the actual extra terminal-partner prime form, not the one-lineage tail upper alone. In particular for a specified original root dyad and a target t in the top log band \(L-O(L^\alpha)\le\log t\le L\), the nonterminal-root contribution summed over all such target dyads is \(O(L^{\alpha-2}H^C)=o(1/L)\). At a nonterminal above X every proper child, and hence all terminals below it, is \(<X\) for large X. Only the true terminal *root* can belong to the remaining top dyad \((X,2X]\), and its m_a is one. The prime root contribution at that dyad is therefore exactly \(t_X\), not an unspecified \(O(1/L)\) error.

Formula (13) holds also with a uniform **outermost** prime root average. To see this, retain the reciprocal lower-dyad means in R62's induction. At the final dyad the identical main term of R55 transfer (1) for the uniform prime law follows by its partial summation against \(1/\log p\) instead of \(1/(p\log p)\), as in R55 variance-gap §2; the conditional near upper estimates survive the bounded ratio of root densities. Thus the same two barriers prove (13) on that final uniform dyad, and (14) is an upper so requires no constant identification. Summing (13) over all remaining target dyads for \(v=L\), the error is \(O(L^{-1-r_0})\). The omitted top reference band in the harmonic main is itself \(O(L^{\alpha-2})\) by the twin upper per dyad. Replacing u by the actual \(\log t\) costs \(O(L^{-2})\). This proves the first equation of (12).

For the second, the exact additive forest count and ordinary integer multiples give
\[
                  E_{A_X}m_a(n)=\sum_{q\le X}\frac{m_a(q)}q
                                                 +O(L^{-2}).   \tag{15}
\]
Indeed each high factor q appears with probability \(1/q+O(1/X)\) for \(q\le2X\); its extra powers have exponentially small total contribution because \(q\ge X^a-2\) when \(m_a(q)>0\). R61 and the path-log comparison with cutoff \(aL\) give \(E m_a(q)\ll1/L\) on all the contributing prime dyads (uniform or reciprocal for this upper). Hence \(\sum_{q\le2X}m_a(q)\ll X/L^2\) by ordinary dyads and PNT, paying every rounding error \(O(1/X)\). The dyad \((X,2X]\) in the reciprocal sum costs \(O(L^{-2})\) too.

For one fixed target dyad T at log-height u, sum (13) over reciprocal q-dyads with \(u+C_0u^\alpha\le v\le L\). Its leading contribution per q-dyad is \((\log2)/u\,\sum_{t\in T}1/t\), from \(Z_v=(\log2)/v+O(v^{-2})\). Thus the total nonterminal harmonic contribution above the collar is
\[
   \frac{L-u}{u}\sum_{t\in T}1/t
          +O(L^{-2-r_0}+L^{\alpha-3}H^C).
\]
Here the lost \(O(L^\alpha)\) near-collar dyads in the reference cost \(O(L^{\alpha-3})\) using \(\sum_{t\in T}1/t\ll L^{-2}\). Their actual nonterminal harmonic contribution is \(O(L^{\alpha-3}H^C)\) by (14). There are no descendants on smaller log-heights below \(u-O(1)\). The direct terminal q=t contributes exactly \(\sum_{t\in T}1/t\). Combining the two terms gives \(L/u\) times the same terminal sum, with the stated power error. This remains valid when the root upper bound X cuts into the collar: then the near and lost-reference estimates alone apply with the actual terminal subset \(t\le X\). Sum over the \(O(L)\) target dyads, using exact boundary subsets and replacing u by \(\log t\). Equations (15) and (14) prove the second formula of (12). Both populations retain the *same* genuine terminal harmonic mass. No Hardy--Littlewood lower or terminal independence is assumed.

Since \(X^a>e^U+2\) eventually, (11) and the bounded pointwise \(m_a\ll_a1\) imply that each expected count in (12) can be replaced by the probability \(m_a\ge1\) with the same type of power-saving error: multiple literal high leaves in the moving larger set are negligible. The terminal harmonic reference is continuous at a mesoscopic log-height window to the required accuracy. More precisely uniformly for \(a\pm\varepsilon_L\) in a fixed compact subinterval of \((0,1)\) with \(\varepsilon_L L\ge1\), the elementary twin dyadic upper gives
\[
     L\sum_{\substack{t\in E\\X^{a-\varepsilon_L}<t\le X^{a+\varepsilon_L}}}
                      1/(t\log t)\ll \varepsilon_L/L+L^{-2}.    \tag{16}
\]
This uses \(O(1+\varepsilon_L L)\) target dyads, each costing \(O(L^{-2})\), even if their actual populations vary greatly.

## 4. The signed joint lower-tail law

Write \(D_W(n)=1-W(n)/(c_W L)\) on the original root populations. Pick a fixed \(0<\zeta<\gamma/4\) (for instance \(\zeta=\gamma/8\)), and tolerance \(\varepsilon_L=L^{-\zeta}\). The fourth bound (1) gives on the **original** dyad, in each population z=P,A,
\[
   \Pr_z(|G_U|>c\,\varepsilon_L L)
             \ll_c L^{-1-2\gamma+4\zeta},                       \tag{17}
\]
for any fixed c>0. The bound is uniform in this moving tolerance. Since \(a_U=c_W+O(1/U)\), since \(\log n=L+O(1)\), and because \(B_U(n)\ll L\) pointwise, the defining compensation and (17) imply
\[
             D_W(n)=B_U(n)/L+O(\varepsilon_L)
\]
outside a probability \(O(L^{-1-\delta_3})\), with a fixed \(\delta_3>0\). Removing (11)'s additional power-small set makes \(B_U(n)/L\) either zero or \(\log t/L\) for the unique genuine high terminal leaf t of this actual tree/forest. These statements hold simultaneously for any **fixed** list \(W_1,\ldots,W_k\) of the indicated observables by a finite union bound. In particular no thermodynamic independence or Gaussian extrapolation to distance L is used.

Fix constants \(a_i\in(0,1)\), let \(a=\max_i a_i\), and denote the joint event
\[
            \mathcal L_z=\{W_i(n)\le(1-a_i)c_{W_i}L
                                               \text{ for all i}\}.
\]
Outside the same small exceptional set its indicator is bounded below and above by the actual single-terminal events at thresholds \(a+C\varepsilon_L\) and \(a-C\varepsilon_L\). The possible numerical/paired-boundary difference is already harmless in (12). Inserting (12), its existence form, and (16), proves for some fixed \(\delta_*>0\)
\[
 \boxed{\begin{split}
       \Pr_{P_X}(\mathcal L_P)
           &=t_X+L\sum_{\substack{t\in E\\X^a<t\le X}}
                         \frac1{t\log t}+O(L^{-1-\delta_*}),\\
       \Pr_{A_X}(\mathcal L_A)
           &=    L\sum_{\substack{t\in E\\X^a<t\le X}}
                         \frac1{t\log t}+O(L^{-1-\delta_*}).
 \end{split}}                                                     \tag{18}
\]
In particular the signed difference of the genuine joint one-sided probability tails is
\[
       \boxed{\quad
             \Pr_{P_X}(\mathcal L_P)-\Pr_{A_X}(\mathcal L_A)
                      = t_X+O(L^{-1-\delta_*}) .
              \quad}                                              \tag{19}
\]
Here \(t_X=2T_2(X)/|P_X|+O(1/|P_X|)\), with the possible dyad endpoint pair crossings. This is a one-sided-tail counterpart to R55's signed covariance gap; it subtracts the same common contribution of genuine earlier large terminal leaves, whereas the prime-root terminal itself contributes a unit tail atom. It is not a claim that either probability separately has a positive main term. The fixed-dimensional joint deviation at this scale is entirely in the common slope direction, because one actual high leaf accounts for it to moving tolerance. Formula (18) contains the actual historical high-terminal supply, including earlier terminal dyads, not just the terminal root count.

**Consequence and limitation.** A known actual terminal dyad of natural or inverse-log total harmonic mass in the range of (18) gives the corresponding genuine joint macroscopic-deficit population (up to the displayed separately retained absolute error). Conversely under finite E the sum and the root atom vanish for sufficiently large X; (18) is then compatible with all R57--59 moderate-deficit positive families, since their deviations are sublinear in L. The new single-large-leaf estimate and the compensated moving fourth moment do not independently produce a lower for the signed probability difference (19). Such a lower at scale \(1/(L(\log L)^B)\) would force new twins, but it is not inferred from the positivity of the two separate variances, the single-root marginal distributions, or the previously attained \(\sqrt{LH}\) deficits. No twin-prime infinitude proof is claimed.

## 5. A moving range of linear thresholds and a wider true-terminal count gate

The preceding tail estimate can in fact be made uniform into a fixed inverse-logarithm power of either endpoint. There is a sufficiently small fixed \(\kappa>0\) such that (18)--(19), with a possibly smaller fixed positive error exponent, hold simultaneously whenever
\[
                  L^{-\kappa}\le a_i\le1-L^{-\kappa}
                                                                  \tag{20}
\]
for the fixed list of observables. This is not an extrapolation of a fixed-a error constant.

For the proof take \(\kappa\) smaller than \(\gamma\), \(\zeta/6\), and the fixed local-law saving exponents below. For a target threshold \(b=a+O(\varepsilon_L)\), \(a=\max a_i\), we have \(b\ge L^{-\kappa}/2\), \(b<1\); let \(U_b=bL\). Thus \(U_b\gg L^{1-\kappa}\gg U\), and the fixed moving fourth-moment and literal-pair exceptions (11),(17) are unchanged. In the terminal mean comparison of section 3 use **R63** (1)--(2), with any fixed exponent \(\gamma_0<1\) such as \(9/10\), and choose \(\kappa<1/10\). Its polynomial log-height ratio applies at every target dyad \(u\ge U_b-O(1)\) and root dyad \(u+C_0u^\alpha\le v\le L+O(1)\), uniformly. R63's variable barriers make its constants uniform in this range; at a uniform outermost prime root use the same partial-summation modification of the far term noted for (13).

The extended version of (13) is
\[
 E_{\pi_v}\sum_{t\in T}N_t(p)
       =\frac vu\sum_{t\in T}1/t+O(v u^{-3-r_2})                  \tag{21}
\]
for a fixed \(r_2>0\): multiply the R63 dyadic local error \(O(u^{-2-r_2})\) by \(v/u\). The additional \(1/u\) relative conversion from the dyad literal path factors is absorbed by decreasing \(r_2<1\). The collar bound (14) remains \(O(u^{-2}(1+\log u)^C)\) for each of its dyads where \(v\asymp u\). For prime roots the sum of (21)'s errors over target dyads is
\[
                   O(L U_b^{-2-r_2})
                 =O(L^{-1-r_2+(2+r_2)\kappa}).
\]
The top collar and terminal root atom are still separated exactly as in section 3.

For the integer harmonic comparison, (21)'s error after reciprocal averaging per q-dyad is \(O(u^{-3-r_2})\), and there are \(O(L)\) q-dyads. For a fixed target dyad, the collar error is \(O(u^{\alpha-3}H^C)\) as before, and the reciprocal quadrature error is \(O(u^{-3}H)\), since summing the main correction \(O(1/(uv)\sum_{t\in T}1/t)\) over \(v\ge u\) costs that bound. Summing over target dyads therefore costs
\[
               O(L U_b^{-2-r_2}+U_b^{\alpha-2}H^C).
\]
Both terms are \(O(L^{-1-\delta'})\) for a sufficiently small fixed \(\kappa\). The replacement of dyad u by \(\log t\) costs \(O(L U_b^{-3})\). For (15) now use \(E_{\pi_v}m_b\ll v/U_b^2\), which follows as in (7), and the rounding/top-q dyad error is \(O(U_b^{-2})\); repeated prime powers at height at least \(e^{U_b}\) remain exponentially negligible. This proves both mean formulas (12) uniformly for the moving b in question. To pass from expected multiplicity to existence, use directly the deterministic inequality
\[
            m_b-1_{\{m_b\ge1\}}\le \tfrac12 K_U
\]
(the pair cutoff of U contains every target t for b as above), so (11)'s proved expectation bound is used, without any growing max-multiplicity loss.

The boundary terminal sum at a moving threshold satisfies
\[
 L\sum_{\substack{t\in E\\X^{a-C\varepsilon_L}<t
                                \le X^{a+C\varepsilon_L}}}
          1/(t\log t)
     \ll \frac{\varepsilon_L}{a^3 L}+\frac1{a^3 L^2}.
\]
Indeed the window contains \(O(1+\varepsilon_L L)\) dyads with log-height \(\asymp aL\), and each contributes \(O(L/(aL)^3)\) by the actual twin upper sieve. With \(\kappa<\zeta/6\) this is \(O(L^{-1-\delta'})\). The same single-large-leaf comparison now proves (18)--(19) uniformly on (20), with all errors separated from any hypothesized positive terminal mass.

There is a concrete wider scalar gate consequence. Set \(a=1-L^{-\kappa}\) for a single W of positive slope. The common historical terminal main in (18) is \(O(L^{-1-\kappa})\), since the window \(X^{1-L^{-\kappa}}<t\le X\) contains only \(O(L^{1-\kappa})\) terminal dyads and each contributes \(O(L^{-2})\). Every actual terminal root has bounded W and so lies in the gate eventually. Hence for a fixed \(\delta'>0\),
\[
 \boxed{\qquad
 \#\{p\in P_X: W(p)\le c_W L^{1-\kappa}\}
            =|E\cap P_X|+O(X/L^{2+\delta'}).
       \qquad}                                                     \tag{22}
\]
The ordinary integer fraction under the same gate is \(O(L^{-1-\delta'})\). In particular (22) applies to \(F_{23}\), and also to the original full lower charge Q, and their fixed joint gate. The threshold is a larger scale than the moderate deficits used to prove R59 pressure lower in the sense that the gate requires an almost-complete linear deficit; unlike R58's broader \(L/H^A\) gate at log-log precision, this narrower \(L^{1-\kappa}\) gate now has a genuine fixed log-power false-count saving. No moving-parameter constant is used to claim a positive count in the gate. The terminal part is the actual unknown terminal population; an independent lower on the left of (22), above its explicit false-count error, is still missing.

The same uniform range (20) also includes the earlier logarithmic-logarithmic gate: for any fixed \(A>0\) take \(a=1-H^{-A}\), \(H=\log L\). Thus for \(W=F_{23}\), Q, or the stated fixed joint normalized gates, the count false relative to \(|E\cap P_X|\) is given by the explicit common terminal-window term of (18) to a fixed log-power error, and is \(O(X/(L^2 H^A))\) by the twin upper (with no extra fixed power of H). This improves the log-log loss in the analogous broad scalar gate of R58 where it applies. The threshold may equivalently be \(L/H^A\) without the slope coefficient by taking \(1-a=1/(c_W H^A)\); the boundary count remains of the same order. The unknown high terminal term is retained, rather than claiming a fixed power-saving false count for this wider gate independently of that term.

## 6. Dimension-free actual internal-history norm gates and tests away from the origin

The fourth-moment proof is uniform enough to handle the entire moving coordinate list of R56, not just a fixed scalar list. For a finite set S of actual **nonterminal** labels put
\[
         V_S(n)=(F_q(n))_{q\in S},\qquad
         c_S=(c_{F_q})_{q\in S}.
\]
These are the literal internal occurrence counts, extended additively. S may depend arbitrarily on X but is fixed throughout the smaller-height inductions for that X; it is not chosen separately for each root. Assume \(23\in S\) for the normalized norm tests below. In particular one can use all internal labels through \(2X+2\).

For any real array \(|s_q|\le1\), the scalar \(W_s=\sum_{q\in S}s_q F_q\) obeys a uniform logarithmic pointwise bound, uniform shift discrepancy at most one on nonterminals (the increment is precisely the reward on the actual root), and **zero** values on every terminal. These bounds have no dependence on S, by the literal vertex count \(O(\log p)\). Its logarithmic slope is \(s\cdot c_S\), bounded uniformly in S and s by the R04 first moment and the same pointwise bound. More explicitly all \(c_{F_q}\ge0\), and using the all-positive array gives \(\|c_S\|_1\ll1\), while \(\|c_S\|_2\ge c_{23}>0\). These are the uniform scalar bounds used already in R56. The proof of section 1 used nonnegativity and positive slope of W only when later defining its normalized lower-tail event; the compensated fourth-moment bound itself required solely the uniform pointwise and shift bounds, the bounded terminal values, and the uniform bounded slope. Thus it applies to each signed W_s, including slope zero and negative slope, with one common constant. The starting range in the crude induction is uniform because its finite values are bounded by the same uniform pointwise bound, and all terminal and mixed estimates in (2)--(6) are uniform in these bounds. In particular neither the choice of \(\gamma\) nor the constant M used in (6) depends on the number of coordinates.

With the same \(B_U,b_U\), put \(a_S=c_S/(1-b_U)\) and
\[
             G_S(n)=V_S(n)-a_S(\log n-B_U(n)).
\]
For every independent Rademacher sign array \(\epsilon\in\{-1,1\}^S\), \(\epsilon\cdot G_S\) is exactly the scalar compensated observable just treated, with its true slope \(\epsilon\cdot c_S\). For any real vector x,
\[
 E_\epsilon |\epsilon\cdot x|^4
          =3(\sum_q x_q^2)^2-2\sum_q x_q^4
                         \ge \|x\|_2^4.
\]
Average the **uniform** scalar (1), then use this finite algebraic identity. This proves without dimension loss, also for moving S,
\[
 \boxed{\quad E_{P_X}\|G_S\|_2^4+E_{A_X}\|G_S\|_2^4
                              \ll L U^2 .\quad}                  \tag{23}
\]
The independent signs are only an identity for a vector norm; no arithmetic independence of internal history coordinates or leaves is assumed.

Thus uniformly in S and in both real populations, outside the same-type \(O(L^{-1-\delta_3})\) exception of (17),
\[
   \left\|\frac{V_S(n)}{\|c_S\|_2 L}
           -\widehat c_S(1-B_U(n)/L)\right\|_2
                  \ll\varepsilon_L,\qquad
         \widehat c_S=c_S/\|c_S\|_2 .
\]
Use here the uniform upper and positive lower of \(\|c_S\|_2\), and \(a_S-c_S=O(\|c_S\|_2/U)\). The coefficient \(1-B_U(n)/L\) is nonnegative up to \(O(1/L)+O(e^{-U}/U)\) by the path-log comparison, including for an integer forest by additivity. Combining with (11), it follows on the *same roots* that the norm-deficit \(1-\|V_S(n)\|_2/(\|c_S\|_2L)\) is either \(O(\varepsilon_L)\) or lies within \(O(\varepsilon_L)\) of the unique actual high-terminal log fraction. Applying (12),(16),(20)--(21) now proves (18)--(19), with the same fixed log-power type of error uniform in S, for the lower norm gate
\[
                   \|V_S(n)\|_2\le(1-a)\|c_S\|_2L
                \qquad (L^{-\kappa}\le a\le1-L^{-\kappa}).
\]
For the \(\ell^1\) gate the scalar \(W=\sum_{q\in S}F_q=\|V_S\|_1\) obeys the same uniform bounds and slope \(\|c_S\|_1\ge c_{23}\), so section 5 applies directly. In particular the full moving internal occurrence list of R58 has the wider low-history gate and the explicit terminal-window comparison above, with no dimension-dependent scalar constant.

One can also state a dimension-free signed comparison for full off-center **test functions**. Define the normalized vector deficit
\[
       D_S(n)=\widehat c_S-V_S(n)/(\|c_S\|_2 L).
\]
Let \(\Psi_S:\mathbb R^S\to\mathbb R\) be any (possibly X-dependent) family of functions with uniformly bounded sup norm and Lipschitz constant in the Euclidean norm, vanishing on a fixed ball of positive radius about the origin. On the good event above and in (11), \(D_S\) is within \(O(\varepsilon_L)\) of zero or of \((\log t/L)\widehat c_S\), for the unique actual high terminal leaf t. The Lipschitz error is incurred only when \(\log t/L\) exceeds a fixed positive constant, smaller than the vanishing radius; this has probability \(O(1/L)\) by (12), so its average cost is \(O(\varepsilon_L/L)\), not merely \(O(\varepsilon_L)\). Removing the bad event costs a constant times its power-small probability: on every root the marked literal count is bounded by an absolute constant depending on the fixed vanishing radius, since every nonzero mark needs a terminal of log-height at least a fixed multiple of L. Replacing the unique high terminal by the sum of such marks over all literal leaves costs \(O(E K_U)\) by (11)'s expectation bound, since only high leaves can have nonzero marks.

The mean of that marked literal count is computed by (12)'s proof, which is uniform for arbitrary actual terminal subsets of each target dyad. Approximate the mark by its value at one log-height in each dyad: its variation is \(O(1/L)\) by the uniform Lipschitz constant and \(\|\widehat c_S\|_2=1\), and the total contributing expected high count is \(O(1/L)\). The approximation error is \(O(L^{-2})\). The common harmonic marked main in the two populations is exactly
\[
       L\sum_{\substack{t\in E\\t\le X}}
          \frac{\Psi_S((\log t/L)\widehat c_S)}{t\log t}
\]
up to the fixed log-power error, since the mark is zero below a fixed macroscopic height. The root terminal mark on \(P_X\) is \(\Psi_S(\widehat c_S)\) (indeed \(V_S=0\) there), while its occurrence-mark approximation differs by \(O(1/L)\) at each root terminal. Consequently a fixed \(\delta''>0\) gives
\[
 \boxed{\quad
 E_{P_X}\Psi_S(D_S)-E_{A_X}\Psi_S(D_S)
        =t_X\Psi_S(\widehat c_S)+O(L^{-1-\delta''}) .
        \quad}                                                    \tag{24}
\]
Constants depend only on the declared uniform bounds and the fixed vanishing radius, not on S or the family of tests. This is the genuine signed off-center measure comparison in the common full internal-history coordinates, with no independent lower of its signed terminal atom.

## 7. The original moving-temperature Laplace comparison with its real common term

Let W be a fixed nonnegative positive-slope observable of section 1, and choose a fixed \(b>0\) with \(b c_W>4\). Put
\[
  \lambda_X=bH/L,\qquad
  \mathcal C_W(X)
      = L\sum_{\substack{t\in E\\ X^{1/2}<t\le X}}
          \frac{\exp\{-b c_W H(1-\log t/L)\}}{t\log t}.
\]
With a fixed \(\delta'>0\), the same genuine original populations satisfy
\[
 \boxed{\begin{split}
   E_{P_X}e^{-\lambda_X W}
       &=t_X+\mathcal C_W(X)+O(L^{-1-\delta'}),\\
   E_{A_X}e^{-\lambda_X W}
       &=    \mathcal C_W(X)+O(L^{-1-\delta'}).
 \end{split}}                                                     \tag{25}
\]
The sum is over actual earlier terminal labels, not an unconditional smooth-density model. This comparison also applies uniformly to the moving scalar all-internal-label count in section 6 including label 23, by using its actual scalar slope in \(\mathcal C_W\) and choosing b large enough for the uniform positive lower on that slope.

Indeed on the same good event of (11),(17), put \(h=0\) in the absence of any high leaf and \(h=\log t/L\) for the unique actual high leaf otherwise. Then \(D_W=1-W/(c_W L)=h+O(\varepsilon_L)\). If \(h\le1/2\), its entire weight is \(O(L^{-bc_W/2}\exp(O(H\varepsilon_L)))\), hence negligible even on a population of probability one. If \(h>1/2\), the mark
\(\Phi_L(h)=\exp\{-b c_W H(1-h)\}\) is uniformly bounded on the accessible height range \(h\le1+O(1/L)\), and has Lipschitz constant \(O(H)\) there (also on a neighborhood of width \(O(\varepsilon_L)\)). Its replacement error is \(O(H\varepsilon_L)\) per retained root, but roots with \(h>1/2\) have probability \(O(1/L)\) by (12); the averaged error is therefore \(O(H\varepsilon_L/L)\), a fixed log-power saving after decreasing its exponent. The cutoff at \(h=1/2\) is imposed on the actual leaf mark, not on the approximate \(D_W\); thus no continuity of the sharp support edge is necessary. Bad roots contribute their power-small probability since the actual Laplace weight is at most one and the number of literal leaves with \(\log t>L/2\) is uniformly bounded. Removing the unique-leaf restriction from the marked sum costs the same type of power-small error by the actual second factorial estimate (11).

The marked literal means are given by section 3's proof of (12), using exact target subsets of each dyad \(t>X^{1/2}\) and the weight \(\Phi_L(\log t/L)\). Its variation within each target dyad is \(O(H/L)\); the total expected count of contributing leaves is \(O(1/L)\), so the approximation costs \(O(H/L^2)\). The reference sum has the analogous error, and the bounded marks multiply R62's absolute local errors by only a fixed constant. The integer harmonic integration has the identical common term \(\mathcal C_W(X)\) by the two parts of (12). On actual terminal roots \(W(t)=O(1)\), so their original contribution is \(t_X+O(t_X H/L)=t_X+O(H/L^2)\); this also agrees with their leaf-mark approximation. These facts prove (25) at the stated power precision.

The ordinary twin upper controls \(\mathcal C_W(X)\ll1/(L H)\): on log-height dyads \(u\in[L/2,L]\) its contribution is at most a constant times \(L u^{-3}\exp\{-bc_WH(1-u/L)\}\), and the resulting geometric/integral sum has effective log-width \(O(L/H)\). Thus (25) identifies the actual positive common term behind the false-root upper of R04 moving-weight.md (on its correspondingly translated dyad and for its stated observables). In particular the **signed** difference of the two normalized moving Laplace pressures equals \(t_X+O(L^{-1-\delta'})\), despite the common nonterminal contribution potentially being larger than that error. This does not give a positive lower for the difference, for \(\mathcal C_W\), or for a new terminal label.
