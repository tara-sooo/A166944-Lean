# R61: finite-root high-terminal transfer, entropy budget, and moving-cut localization

This is a paper argument on the actual prime genealogy. It uses R55's fixed one-tag comparison (hence the stated Hughes external inputs), its large-child cofactor upper moments from R04, classical prime upper sieves, and the R61 moving compensated terminal-cutoff theorem of the sieve group (hence also its stated external primitive-root input). The new path estimate is for a *finite* initial prime dyad and a moving high cutoff, rather than the limiting entrance measure taken at fixed cutoff. It compares positive terminal mass to true terminal density in the accessible range. No independent positive supply of the required low-history root population is established.

## 1. Statements on the genuine finite-root ensemble

Let \(D(p)=p-2e(p)\) for primes p>3, stop the actual genealogy at genuine twin endpoints E, and use the usual log-size-biased kernel \(K(p,q)=v_q(D(p))\log q/\log D(p)\) at genuine nonterminals. Fix \(X\) large, write \(L=\log X\), \(H=\log L\), and take a moving cutoff \(Y=e^U\) with
\[
                         L^\gamma\le U\le L
                  \quad (0<\gamma<1\ \hbox{fixed}).
\]
Let T be an arbitrary subset of actual terminal labels \(q>Y-2\). Write
\[
 h(p)=\Pr_p(\text{stop in }T),\qquad
 \mu_*=\sup_{U-4\le v\le L+2}\pi_v(T),
\]
where \(\pi_v\) denotes the ordinary reciprocal prime probability on \((e^v,2e^v]\). Only actual labels up to \(2X+2\) can matter. The constant 4 allows endpoint dyads including a pair that straddles the numerical cutoff. We prove, uniformly in T and this moving Y,
\[
 \boxed{\begin{split}
        E_{\nu_X} h(p)&\ll_\gamma 1/U,\\
        E_{\nu_X} h(p)&\ll_{\gamma,J} (1+H)^{C_J}\mu_*+L^{-J}
                                 \quad(J>0\ \hbox{fixed}).
 \end{split}}                                                     \tag{1}
\]
The second upper carries the actual relative terminal supply \(\mu_*\) apart from a fixed log-log loss and a separately adjustable inverse-log error. The first uses the ordinary twin upper sieve but does not assume finite/power-sparse twins. Both are finite-root statements, not inferences from R28's limiting occupation law.

The proof follows a cutoff-moment induction for a bounded stopping reward. It does not require the exact return-below-cutoff law to be relatively accurate on a moving terminal cohort.

## 2. A finite-root far comparison and the near-prefix bounds

Use a translated \(\log2\)-grid of prime dyad lower endpoints \(v=L-j\log2\), descending from L until below \(U-4\). Write \(P=e^v\) and \(a(v)=E_{\pi_v}h\). In what follows \(v\ge U-4\), all children of nonterminal roots \(p\in(P,2P]\) are below \(P/2\) for large P, so their containing grid dyads have strictly smaller lower endpoints. We induct with a nondecreasing positive bound \(A(v)\) on these smaller dyads. All constants can depend on \(\gamma\) and the fixed inverse-log error requested. We will have \(A(v)\ge L^{-J_0}\) for a fixed \(J_0\).

Fix the R55 single-tag exponent \(\alpha<1\) sufficiently close to 1 so \(\alpha>1/2\), and let \(R=P\exp(-2v^\alpha)\). At a nonterminal root the possible child above R is unique and has exponent one. Repeated *high* label powers are negligible: since \(h(q)=0\) for \(q\le Y-2\), the event \(q^2\mid D(p)\) with \(q>Y-2\) has upper normalized probability \(O(v e^{-U})\), by counting all integers divisible by such powers of q. We will also discard these events after fixed-length short prefixes below. Their costs are still smaller than every fixed power of \(1/L\), because \(U\ge L^\gamma\).

For the far part \(q\le R\) at the original root, use R55 transfer (1) with the one-prime weight \(h(q)\log q/v\), supported on \(Y-2<q\le R\). It is bounded by one; R55 has a uniform relative saving and arbitrary fixed inverse-log additive error for this weight. The terminal root itself gives no far divisor, and the varying exact denominator \(\log D(p)\) changes \(v\) only relatively by \(O(1/v)\). The replacements \(1/(q-1)\) by \(1/q\) and the discarded repeated high powers are negligible. The far part is therefore at most
\[
       (1+O(v^{-\xi}))\,\frac1v
          \sum_{\substack{Y-2<q\le R\\q\ {\rm prime}}}
                                h(q)\log q/q + O(L^{-J_1})       \tag{2}
\]
for fixed \(\xi>0\) and any prescribed fixed \(J_1\), by requesting a sufficiently large local exponent (since \(v\gg L^\gamma\)). This uses the actual h(q), not an independent distribution of labels.

We establish the following near-part upper, for another fixed \(\xi'>0\), each fixed \(J_1>0\), and an integer C depending on the requested accuracy:
\[
 \text{original near contribution}\ \ll\
        v^{-\xi'}(1+\log v)^C A(v)+L^{-J_1}
          +\begin{cases}
              \mu_*(1+H)^C,&\text{relative terminal source},\\
              v^{-2}(1+\log v)^C,&\text{absolute terminal source}.
            \end{cases}                                         \tag{3}
\]
The two versions differ only in the estimate for an early genuine terminal reached along a short prefix. We give the details because a bound on ordinary near chains alone cannot be transferred to arbitrary conditioned occupation.

Call an edge to a label above the *same fixed* R short when its actual cofactor \(b=D(p)/q\) is \(<2v^{100}\), and otherwise long (a harmless choice of dyadic cutoff near \(v^{100}\) is also possible). In a short step all sibling factors belong to \(b<2v^{100}<Y-2\), so they have zero h-reward. Thus the exact h-recurrence along a short step gives \(h(p)\le h(q)\). Follow the actual short prefix for at most m steps, where m is a sufficiently large fixed integer in terms of \(\gamma,J_1\). For a fixed prefix of j short cofactors and signs, \(p_0=p\) is an injective affine function of the current prime \(p_j\):
\[
             p_0=B_*p_j+O(B_*),\qquad B_*=\prod_{i=1}^j b_i .
\]
Each \(b_i\ge5\) because its parent is nonterminal. The current interval has scale \(P/B_*\), its log-height is \(v+O_m(\log v)\), and \(\sum_{\text{prefixes}}1/B_*\ll_m(1+\log v)^j\), including signs.

Repeated high powers after a fixed such prefix can be discarded with ordinary integer counting \(O((P/B_*) e^{-U})\) on the current variable \(p_j\), since \(D(p_j)\ll P/B_*\) and \(\sum_{q\ge Y-2}q^{-2}\ll e^{-U}\). Normalize by \(v/P\) for original roots and sum the prefix harmonic costs. This justifies ignoring high multiplicities in the following exit estimates. Dropping all prime restrictions in this negligible upper does not modify the actual retained genealogies.

**Long near exit.** Suppose after j short steps the current parent has a long near child \(q>R=B_{\rm cut}\) and cofactor \(b\ge v^{100}\). Split b into dyadic blocks \(B\le b<2B\), \(B\le3e^{2v^\alpha}\). For each fixed prefix ignore primality of the earlier ancestors, and use R04 (C), as in R54/R55 transfer, for the function \(f(q)\) counting b in the block for which \(bq\pm2\) is prime. The current q interval has scale \(Q\asymp P/(B_*B)\), with \(\log Q\asymp v\). With \(k_0=\lfloor\log v\rfloor\), that actual cofactor upper moment is
\[
                 \sum_{q\ {\rm prime}} f(q)^{k_0}
                        \ll (Q/v)(C k_0 B/v)^{k_0}.
\]
The sum can be taken on the containing fixed-ratio q interval; its primes are near the original height, since we only treat q>R. The inductive bound on \(h\) on the smaller grid dyads gives \(\sum h(q)\ll (Q/v)A(v)\) there. Since \(0\le h\le1\), Hölder yields
\[
    \sum_{q\ {\rm prime}} f(q)h(q)
             \ll (Q/v)(C k_0 B/v) A(v)^{\,1-1/k_0}.
\]
Our fixed floor \(A(v)\ge L^{-J_0}\) makes \(A(v)^{-1/k_0}=O_{\gamma,J_0}(1)\), since \(\log v\ge\gamma H-O(1)\). If A(v)>1 this replacement only improves the upper. Normalize the original reciprocal root probability by \(O(v/P)\), sum the \(O(v^\alpha)\) b blocks and prefix costs. As the actual one-edge K weight is at most one, the result is \(O(v^{\alpha-1}(1+\log v)^{C_m}A(v))\). This applies also at j=0.

**Far exit after short prefix.** At any \(1\le j<m\), if \(p_j\) has a child r in \((Y-2,R]\), count its parents with the actual prefix still fixed. Here \(p_j=c r\pm2\) and all earlier j ancestors are prime affine forms in the free variable c on scale \(P/(B_*r)\). Its log-length is at least \(v^\alpha\), because \(r\le R\) and \(B_*\le(2v^{100})^m\). The j+1 rational roots of these forms are distinct: the constant term of any consecutive composition of maps \(x\mapsto b_i x\pm2\) starting at zero is nonzero, since after the first addition of 2 the absolute value strictly increases when multiplied by at least five and shifted by a signed 2. This also checks distinctness if a sign changes. The fixed-dimensional upper sieve, with the usual \((1+\log v)^{C_m}\) singular-factor loss for coefficients of log-size \(O_m(v)\), gives
\[
                         \ll \frac{P(1+\log v)^{C_m}}
                                      {B_* r v^{(j+1)\alpha}}
\]
candidate actual prime chains for each specified r; the free variable is long enough for its rounding error. The high multiplicities were already removed. Multiply the genuine last-step size factor \(O(\log r/v)\) and \(h(r)\), and normalize the original roots by \(O(v/P)\). Since \(\sum_{r\le R}(\log r)h(r)/r\ll v A(v)\) on lower grid dyads, the result summed over prefixes is \(O(v^{1-2\alpha}(1+\log v)^{C_m}A(v))\), uniformly over \(1\le j<m\). If a current exit has both a long near child and far children, their h-contributions can be bounded separately by these two positive estimates, not by ignoring its far children.

**Early true terminal.** For a fixed prefix of \(j\ge1\) short edges ending at q in T, the root is determined by q. Its containing actual q interval is a union of a bounded number of containing dyads; those meeting T have lower log-endpoint at least \(U-4\) and \(\asymp v\). By the definition of \(\mu_*\), the number of q is \(O((P/B_*)\mu_*/v)\). Normalize at the original roots and sum \(1/B_*\) to obtain \(O(\mu_*(1+H)^{C_m})\). This relative source upper drops earlier primality, but not the actual T condition. Alternatively ignore the subset T and retain the true terminal partner primality \(q\pm2\) along with q and all j ancestors. The j+2 actual prime forms in q have nonproportional rational roots; the normalized intercept of each ancestor lies in \([-1/2,1/2]\), whereas the terminal partner has normalized intercept \(\pm2\), and the earlier distinctness calculation applies. The ordinary fixed-form upper sieve and prefix weights then give \(O(v^{-j-1}(1+\log v)^{C_m})\) in reciprocal prime probability. Summing fixed \(j\ge1\) proves the absolute source term in (3).

**Unfinished short string.** If all m short edges occur, bound the remaining h by one. Each fixed tuple gives m+1 genuinely prime affine forms in the variable \(p_m\), with distinct roots as above. The same sieve in an interval of scale \(P/B_*\), after normalization and summing \(1/B_*\), gives \(O(v^{-m}(1+\log v)^{C_m})\). Take a sufficiently large fixed m in terms of \(\gamma,J_1\) to make this \(O(L^{-J_1})\). This completes (3). All moments and all word lengths used in it are fixed before X grows; no selected conditioned near-chain law is inferred from the ordinary one without the explicit estimates above.

## 3. Closing the two moving-cut barriers

Put \(w_0=U-4\) (a fixed endpoint tolerance, positive for the considered ranges). All grid dyads below \(w_0\) have h identically zero. For v at or above \(w_0\) the original root terminal contribution is at most \(\mu_*\) in the relative version, and at most \(C/v\) in the absolute version by the ordinary twin upper sieve.

For the **relative source** take fixed \(J_0>J+2\), choose all additive errors in (2)–(3) much smaller than \(L^{-J_0}\), and let
\[
 M=C_0\{\mu_*(1+H)^C+L^{-J_0}\},\qquad
 A(v)=M(1+\log(v/w_0)).
\]
Choose C and then \(C_0\) large enough to absorb the terminal source and its fixed-prefix loss (3). The far sum on lower grid dyads is bounded by the integral of the barrier: their log-prime reciprocal mass is \(\log2+O(1/w)\), by PNT, and the barrier is nondecreasing. The integral identity is
\[
                  v^{-1}\int_{w_0}^v A(w)\,dw
                       =M\log(v/w_0)=A(v)-M .
\]
Endpoint/grid errors are \(O(A(v)/w_0)\), and the power-relative errors of (2) and (3) times \(A(v)\le M(1+H)\) are all \(o(M)\), uniformly \(v\ge w_0\gg L^\gamma\). Hence (2), (3) and the original terminal source close the induction \(a(v)\le A(v)\). At \(v=L\), absorb the factor \(1+H\) into C and use \(J_0>J+2\). This proves the second upper of (1). The maybe very small actual tag density \(\mu_*\) is never divided into an unqualified absolute transfer error.

For the **absolute source** there is a sharper barrier, not multiplying the \(1/U\) scale by powers of H. Take \(r>0\) fixed smaller than \(\gamma,\xi,\xi'\) and the positive power savings in (3) after absorbing its fixed log factors; let
\[
       A(v)=\frac{C_1}{w_0}
                         \exp\{C_2(w_0^{-r}-v^{-r})\}.
\]
Here \(C_1,C_2\) are sufficiently large fixed constants. The floor condition for (3) is satisfied since \(A(v)\gg1/L\). For \(v\le2w_0\) monotonicity of A gives
\(v^{-1}\int_{w_0}^v A(w)dw\le A(v)(1-w_0/v)\), with a fixed margin. For \(v\ge2w_0\) additionally use \(w\in[v/2,3v/4]\), on which \(A(w)\le A(v)(1-c C_2 v^{-r})\) for large X; hence
\[
       v^{-1}\int_{w_0}^v A(w)\,dw
           \le A(v)(1-w_0/v)-c'C_2v^{-r}A(v).
\]
Here the term \(A(v) w_0/v\ge C_1/v\) pays the root terminal source and the \(o(1/v)\) early-terminal contribution in (3). The further margin for \(v\ge2w_0\) pays all power-relative near and far errors with the chosen r; the grid error \(O(A(v)/w_0)\) is also smaller since \(r<\gamma\). For \(v\le2w_0\), take \(C_1\) large enough for the root source and small relative errors. The additive floor errors are negligible by taking \(J_1\) sufficiently large. Thus the same induction closes. Since \(w_0\asymp U\) and the exponential factor is bounded, this proves the first bound of (1). This does not need a uniform-in-root independent distribution of terminal labels or any new true terminal supply.

## 4. Consequence for the moving compensated pressure and actual terminal counts

Use the R61 sieve-group dichotomy. If the required fixed omitted primitive-root witness fails, the external primitive-root lower and R56 nonterminal zero upper already give actual twins \(\gg X/\log^2 X\) in every sufficiently large dyad. Otherwise, for each fixed \(\lambda>0\), the moving compensated result, with
\[
 d_Y=\frac{\log\log Y+(1-\eta_0)\log\log\log Y}{\log Y},
 \quad 0<\eta_0<1\ \hbox{fixed},\qquad \beta_Y=d_Y
\]
gives
\[
     \sum_{X<p\le2X}
             \exp(-\lambda F_t(p)-d_Y B_Y(p))
                        \ll X e^{-d_Y L}.                       \tag{4}
\]
Here we use its minimal positive terminal coefficient, not a temperature tending to zero on the internal count. Its constants and initial threshold may depend on fixed \(\lambda,\eta_0\); we use the claimed uniformity in Y after that threshold. The same true terminal pairs are included in \(B_Y\) as in R56. Formula (1) applies to \(T=\{q\in E:q^+>Y\}\), where \(q^+\) is the upper pair member; all such leaves have \(q>Y-2\).

For each fixed \(C_0>0\) choose \(Y=X^\theta\) with \(0<\theta<1\) a sufficiently small fixed constant. Then \(d_Y L=(H+(1-\eta_0)\log H+O(1))/\theta\). For any fixed \(0<b<1\), (4) bounds the actual root count of
\[
                F_t(p)\le C_0 H,\qquad B_Y(p)\le bL
\]
by \(O(X\exp(-(1-b)d_Y L+\lambda C_0H))\). Take \(\theta\) small enough that \((1-b)/\theta-\lambda C_0>3\). All other roots with this low count have literal high-terminal log mass \(>bL\). By the uniform literal/path ratio of R56 (no independence of branches), on each such root \(h(p)\ge b/2\) for all large X. The absolute finite-root estimate of (1) now bounds their ordinary prime fraction by \(O_\theta(1/L)\). Thus in the second alternative we get the sharper small-count upper
\[
             \boxed{\#\{X<p\le2X:F_t(p)\le C_0 H\}
                              \ll_{C_0}X/L^2.}                 \tag{5}
\]
The first alternative already supplies twin primes at this natural scale. Formula (5) does not infer their supply; it improves on the loss one gets from the elementary fixed internal-label exponential upper if \(F_t\) itself grows with H.

Similarly, for a fixed \(0<a<1\), choose \(U=\log Y=c L^{1-a}H\) with a sufficiently small positive fixed c. This lies in the range of (1) for any fixed \(\gamma<1-a\). Then \(d_Y L=(1-a+o(1))L^a/c\), so (4) gives an exponentially small exception among low-count \(F_t(p)\le L^a\) roots with \(B_Y(p)\le bL\). Apply \(E h\ll1/U\) to the others. In the same second alternative,
\[
               \#\{X<p\le2X:F_t(p)\le L^a\}
                    \ll_a X/(L^{2-a}H).                        \tag{6}
\]
This is a true moving-cut small-count upper with no finite-terminal-size assumption. It is not a fixed-power exponent saving.

There is also a quantitative positive *conditional localization*. Suppose one independently supplies a genuine root cohort of size \(\gg X/L^A\) satisfying \(F_t(p)\le C_0 H\), with fixed \(A\ge1\). Choose the same \(Y=X^\theta\) but take \((1-b)/\theta-\lambda C_0>A+1\). Equation (4) forces \(B_Y>bL\) on all but a negligible part of that cohort. Hence \(E_{\nu_X}h\gg L^{1-A}\). Apply the relative version of (1), requesting \(J>A+2\). It forces an actual terminal dyad \((Z,2Z]\), \(X^\theta/O(1)\le Z\le O(X)\), with reciprocal terminal fraction \(\gg L^{1-A}/H^C\); the supremum definition can equivalently be approached by an actual dyad of this range. Since \(\log Z\asymp_\theta L\), the resulting genuine terminal count in its dyad (and twin-pair count with only an O(1) endpoint crossing) is
\[
 \boxed{\quad
       T_2(Z)\gg \frac{Z}{(\log Z)^A(\log\log Z)^C} .
       \quad}                                                     \tag{7}
\]
In particular the exponent of the originally supplied rare prime-root count is retained at a polynomially related genuine terminal height (up to log-log loss), rather than merely detecting one terminal beyond a fixed palette. The low-count cohort lower is still missing. If the primitive-root witness fails the first alternative already yields the stronger natural-scale conclusion. Formula (7) is conditional on the asserted independent root supply.

## 5. Entropy transport for arbitrary selected root laws

The minimal moving coefficient gives a precise entropy criterion, extending the deterministic cohort version to arbitrary tilted root measures on the same arithmetic population. Let \(\nu_X\) again be the genuine reciprocal-prime law, and let \(\mu_X\) be any probability on this prime dyad. By the exact Gibbs/cloud identity of R60, or the finite log-sum inequality, (4) implies
\[
 \boxed{\quad
    D_{\rm KL}(\mu_X\Vert\nu_X)+\lambda E_{\mu_X}F_t
                     +d_Y E_{\mu_X}B_Y
                    \ge d_Y L-O(H) .\quad}                       \tag{8}
\]
Indeed the normalized reciprocal pressure is \(O(L e^{-d_Y L})\). In particular if \(d_Y L\gg H\), and an actual root law has both \(D_{\rm KL}(\mu_X\Vert\nu_X)=o(d_Y L)\) and \(E_{\mu_X}F_t=o(d_Y L)\), then \(E_{\mu_X}(B_Y/L)\ge1-o(1)\). By the pointwise R56 log/path comparison \(B_Y(p)/\log p\le1+O(1/(Y\log Y))\), so almost every root under that law has \(B_Y/L=1-o(1)\) and actual high-terminal path hitting probability \(1-o(1)\). This is an almost-whole-frontier statement at a genuinely moving cutoff.

Moreover if an event in the same real prime dyad has \(\mu_X\)-probability \(1-\varepsilon_X\), the two-set entropy inequality gives
\[
 \nu_X(\text{event})
         \ge \exp\{-(D_{\rm KL}(\mu_X\Vert\nu_X)+\log2)/(1-\varepsilon_X)\}.
\]
Consequently the preceding small-entropy/low-count budget would force a prime population of size at least \(X\exp(-o(d_Y L))/L\) of actual roots with near-total high-terminal hit mass, for some threshold tending to one, not just a conditional mark of one path. The existence of such a low-count, low-entropy law is equivalent to a strong positive supply issue, not established by (8).

For example a lower for the unpenalized fixed \(\lambda\) pressure \(E_{\nu_X}\exp(-\lambda F_t)\ge\exp(-o(d_Y L))\) would be sufficient: its own Gibbs law has \(D+\lambda EF_t=-\log E_{\nu_X}\exp(-\lambda F_t)=o(d_Y L)\). The R60 positive pressure correction at exponent \(1-\lambda a_{Y_0}\), however, is a different scale and does not give this lower. Likewise a super-moderate negative centered value under the R60 tilt has no proven entropy cost \(o(d_Y L)\) or low-count expectation in the required range. The number of sampled paths in the exact no-mark cloud must still be proportional to log-root height to retain the full pressure. A choice of only \(o(L)\) paths cannot replace this law.

**Status.** The moving pressure upper and full actual terminal path law now give sharp small-count and relative terminal-localization statements for finite prime dyads, with an explicit original-measure entropy budget. No positive inverse-log or subpower rare low-count root supply is established by these upper bounds. They remain compatible with finite twins; the alternative witness case is already the genuinely positive twin-prime conclusion of the stated external input.
