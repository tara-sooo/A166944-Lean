# All original ordered rare-tag events at the true terminal scale

Round 31 extension of the R29 [skipped far ordered-tag law](../round-29/skipped-far-ordered-tag-law.md), using the R28 full actual occupation and its strict accelerated-source domination. The last tag must consist of actual terminal primes. We retain the external R21 relative shifted-prime input (and thus the stated Hughes theorem), not a new prime-tuple asymptotic. The result is a relative comparison **if an actual terminal cohort has sufficient mass**; it does not supply such a cohort.

Use the same true stopped prime kernel K, near part \(K_N\), far part \(K_F\), \(\alpha=1-r\) as R28, and actual accelerated kernel
\[
 G_N=\sum_{\ell\ge0}K_N^\ell,\qquad P=G_NK_F.
\]
Write \(w(q)=1/q,\ v(q)=\log q/q,\ \rho\) for the actual limiting all-visit measure, and \(\widehat\rho\) for the actual limiting far-arrival measure. Every step uses a prime divisor of the actual nonterminal neighbor \(D(p)=p-2e(p)\); terminal rows are zero. All limiting expectations refer to the same genuine high-root ensemble as R25--29.

Fix \(k\ge2\), exponents
\[
 0<a_k<b_k<a_{k-1}<b_{k-1}<\cdots<a_1<b_1,\qquad L=\log X,
\]
and disjoint boxes \(I_i=[X^{a_i},X^{b_i})\). For \(i<k\) let \(T_i\) consist of the actual primes of \(I_i\) in one unit class modulo \(Q_i=3\cdot2^{m_i}\), \(m_i\ge1\), where \(Q_i\le L^{\gamma_i}\) and \(\gamma_*=\max_{i<k}\gamma_i<r\). These classes may vary with X. Let \(T=T_k\subset E\cap I_k\) be any existing true terminal subset, with \(E\) the genuine twin endpoint set. Put
\[
 W=\prod_{i<k}w(T_i),\qquad M_T=w(T),\qquad
 R_T=(w(G_N-I))(T).
\]

Denote by \(C\) the number of ordered tuples of **all actual visits** to these tags, and by \(C_F\) its restriction to tuples for which every selected visit is a far arrival. Between successive selected visits arbitrarily many other actual visits are permitted. For each fixed X, the count and event limits exist: the possible marked labels form a finite set, and the probability of visiting any specified ordered list of those labels factors through the visit probability of its first label and the actual forward hitting probabilities. The first-label probability converges to its \(\rho\) value (or \(\widehat\rho\) for a specified far arrival); strict descent prevents any label repetition. Each eligible list's far-status restrictions after its first label are also conditions only on its genuine forward edges. Finite sums give the count limits, and finite inclusion-exclusion over the eligible lists gives the event limits. Then for some fixed \(\epsilon>0\), every fixed \(J>0\), and every such T,
\[
 \boxed{\quad
 0\le {\mathbb E}(C-C_F)
 \ \ll_{k,J}\ W\big(L^{-\epsilon}M_T+R_T\big)+O_J(L^{-J}).
 \quad}                                                        \tag{1}
\]
The epsilon may be chosen depending only on the fixed exponents, \(\alpha\), and \(\gamma_*\), not on the terminal set. Additive savings, as in R29, are prescribed fixed powers, not pointwise exponential accuracy. Combined with R29 this gives
\[
 {\mathbb E}C=WM_T\big(1+O(L^{-\epsilon})\big)
                    +O(W R_T)+O_J(L^{-J}).                    \tag{2}
\]

For a useful absolute estimate for the terminal surcharge \(R_T\), cover T by \(m\) dyads \([Y_j,2Y_j)\) at log-height comparable to L, for instance chosen from a fixed dyadic partition of \(I_k\) enlarged at its two boundaries; take \(1\le m\ll L\) for nonempty T. The R28 extra-partner-prime sieve gives uniformly
\[
 R_T\ll m L^{-2-r}(\log L)^{C_0}.                               \tag{3}
\]
Consequently, for any fixed \(0<\eta<r\), if the **real** mass satisfies
\[
             M_T\gg m L^{-2-r+\eta},                            \tag{4}
\]
then (2) is a relative asymptotic. If additionally \(w(T_i)\to0\) for every \(i<k\), the all-original ordered event satisfies
\[
 \boxed{\qquad
 \Pr(C\ge1)=(1+o(1))\prod_{i=1}^{k}w(T_i).
 \qquad}                                                       \tag{5}
\]
This covers, in particular, a terminal dyad with its natural reciprocal mass \(\gg L^{-2}\), or a terminal box of fixed positive log-height ratio with mass \(\gg L^{-1}\). The condition (4) is even somewhat smaller than these respective natural scales. It is not a known unconditional positive lower for a new terminal subset. For empty T the actual counts and event are exactly zero. If some earlier progression is not rare, (1)--(2) still hold, while the event comparison is to the corresponding far event, not necessarily to the product of the means.

## 1. Decomposition by real far blocks; removal only of long selected offsets

On an actual descending lineage, regard every far arrival as the beginning of a block. The following consecutive near steps belong to that block, up to termination or the next far edge, whose child begins the next block. A selected visit is at offset \(\ell=0\) if it is that block's far arrival, or at offset \(\ell\ge1\) if it occurs after \(\ell\) consecutive near steps from that far arrival. There may initially be a prefix before the first far arrival in a finite-root lineage.

Fix an integer h, to be chosen large depending on the desired additive error power. We may discard all tuples containing a selected visit whose offset is at least h, and all tuples containing any selected visit from the initial prefix, with total limiting expected count \(O_J(L^{-J})\). Here is the exact justification, including the large starting heights which could otherwise create an unjustified tail interchange.

Let \(\mathcal I=\bigcup_i I_i\) on the true primes, a fixed finite set for fixed X. In a finite-root ensemble, the expected count of its visits not belonging to a genuine block at an offset \(\ell<h\) is the all-visit count minus the genuine block contributions at offsets \(0,\ldots,h-1\). For fixed X and h these latter contributions have only finitely many possible far-start labels: if the starting log-height is u and the offset-\(\ell\) visit has log-height at most \(b_1L\), then
\[
 u-hu^\alpha\le b_1L,
\]
so \(u\le 2b_1L\) for sufficiently large X, and even \(u\le b_1L+O_h(L^\alpha)\). Thus the high-root limit of the short-offset count is exactly
\(\widehat\rho \sum_{\ell<h}K_N^\ell(\mathcal I)\), by the finite summation of the actual limiting source measures and the true descendant kernel. The total visit limit is \(\rho(\mathcal I)\). The exact R28 identity \(\rho=\widehat\rho G_N\) therefore identifies their nonnegative limiting difference with
\[
 \widehat\rho\sum_{\ell\ge h}K_N^\ell(\mathcal I).
\]
This handles the initial prefix too, without an exchange of an infinite starting-height tail with a finite-root limit.

All possible starting labels for the last display lie above \(X^{a_k}\). R28 bounds the ordinary w long-word sum on this high tail by \(O_h(L^{1-hr}(\log L)^{C_h})\). Its actual source bound
\(\sum_{p\ge X^{a_k}}\log p\,(\widehat\rho(p)-w(p))_+\ll_J L^{-J}\)
pays the replacement of w by \(\widehat\rho\), since the continuation visit reward is at most \(O(\log p)\). Thus the last display is \(O_J(L^{-J})\) for h chosen as a sufficiently large fixed integer and the original source saving chosen accordingly.

For a given actual lineage there are at most \(O(L)\) visits in the encompassing range \([X^{a_k},X^{b_1})\), because every actual high nonterminal step drops log-height by at least an absolute positive constant: its neighbor has at least two factors, all at least five. The number of ordered k-tuples is therefore bounded by \(O_k(L^k)\). Counting tuples containing one of the above exceptional visits costs at most this deterministic factor times the expected exceptional visit count. Increasing h and the input source saving proves the asserted arbitrary-power error. This argument removes only large **selected offsets**; a short marked offset may be followed by an arbitrarily long actual continuation.

All remaining selected visits lie at offsets \(0\le\ell<h\). If the selected tag is \(T_i\), the log-height of its far-start label lies in
\[
       [a_i L,\ b_i L+O_h(L^\alpha)).
\]
The interval can be extended upward to the end of the next containing cell(s), as described below. Since the prescribed boxes have fixed strictly positive separations in log-height divided by L, two distinct prescribed selected tags of a retained tuple cannot lie in the same far block. In particular, if a nonfinal selected visit is a near mark, its block must have a next far arrival before the next selected block begins. The next far arrival is allowed to be arbitrarily far below the mark.

## 2. True short-mark kernel compared with the reference cells

Take the reference cells of R29 with widths \(\Delta_i\asymp\Delta=L^\theta\), where
\[
       \alpha+\gamma_*<\theta<1.
\]
Use an extra upper margin of width comparable to \(\Delta\) above \(b_1L\) (at least \(O_h(L^\alpha)\)), and include all original box boundaries in the partition. This retains all R29 estimates: every cell lies at log-height comparable to L; the total number is \(O(L^{1-\theta})\); the row contraction of the reference upper kernel below is uniformly strictly less than one, with only \(O(\Delta/L)\) change from the old range. Let
\[
 V_j=\sum_{q\in C_j}v(q),\quad
 \mu_j=v|_{C_j}/V_j,\quad
 P^+(i,j)=\mathbf1_{j\le i}V_j/u_i,
\]
where \(u_i\) is the left log endpoint. For a prescribed unit class a, \(\mu_j^a\) is the corresponding normalized restriction, of total fraction \(V_j^a/V_j\) in \(\mu_j\). The known estimates are \(V_j\sim\Delta_j\), \(V_j^a\sim\Delta_j/\varphi(Q)\), and
\[
 \mu_i^a P\ \le\
       (1+\epsilon_L)\sum_{j\le i}P^+(i,j)\mu_j+e_i,
 \qquad \epsilon_L=O(L^{-\epsilon_0}),\quad
       \|e_i\|_1\ll_J L^{-J},                                  \tag{6}
\]
including a=unrestricted. This is the R29 actual one-step measure upper comparison, not a conditional independence assumption. The comparison holds on the chosen finite height range for arbitrary endpoint subsets.

For each nonfinal near mark \(T_i\), define the positive actual kernel
\[
 M_i=\sum_{\ell=1}^{h-1}\sum_{j\ge0}
                     K_N^\ell\,1_{T_i}\,K_N^j K_F,              \tag{7}
\]
where \(1_{T_i}\) acts by diagonal restriction. This kernel counts each eligible short-offset selected mark once, then completes the genuine block to its next far arrival. It does not choose a new starting prime after seeing the mark. A block without a subsequent far arrival contributes zero, as necessary for a nonfinal selected mark in a retained tuple. Its row sums are at most \(h-1\): on a genuine block there are at most that many eligible offsets. Pointwise, by grouping the total near-run length \(\ell+j\),
\[
             M_i\le (h-1)(P-K_F).                               \tag{8}
\]
Allow all starting cells which meet \([a_iL,b_iL+O_h(L^\alpha))\). Their union will be called the expanded box of tag i, on the true prime labels. It contains only \(O_h(1)\) extra cells above the original box, with total harmonic mass \(O(\Delta/L)\). We use no progression restriction on the far-start label of a near mark: the required class is a restriction at the actual near child in (7).

From the R28 proof of strict accelerated domination, as isolated in R29 ordered-relative-prime-tags (4), we have
\[
 (w(P-K_F))(q)\le C(\log q)^{-r}w(q)+e(q),\qquad
      \sum_{q\ge X^{a_k}}e(q)\ll_J L^{-J}.                       \tag{9}
\]
The exceptional measure here is nonnegative; its tail is arbitrary inverse-log. For the **actual** incoming reference measure \(\mu_c\) at an eligible parent cell, (8)--(9) therefore imply, on our height range,
\[
 \begin{split}
 (\mu_c M_i)(q)
 &\le \frac{C_h L}{V_c}(w(P-K_F))(q)\\
 &\le \frac{C_h L^{1-r}}{\Delta}w(q)+\widetilde e_c(q).
 \end{split}
\]
Errors have arbitrary inverse-log total after increasing the input power. Since M descends, it produces no labels in cells above c. On cells \(j\le c\), \((v(q)/u_c)/w(q)=\log q/u_c\) is bounded above and below by positive fixed constants over the entire range. Hence
\[
 \boxed{\qquad
 \mu_c M_i\ \le\
       \zeta_L\sum_{j\le c}P^+(c,j)\mu_j+\widetilde e_c,\qquad
 \zeta_L=C_h L^{\alpha-\theta},\quad
       \|\widetilde e_c\|_1\ll_{h,J}L^{-J}.
 \qquad}                                                        \tag{10}
\]
In particular this comparison has **relative** saving even against the loss of the progression class of the marked tag:
\[
       \zeta_L\,\varphi(Q_i)\ll_h
                    L^{\alpha+\gamma_*-\theta}=o(1).             \tag{11}
\]
No independent chance of satisfying the class at a near child was assumed. Rather, we discarded that class in bounding (7), and the suppression of an actual marked near block in (10) is stronger than the entire discarded class factor.

If the *final* selected visit is near, no forced far edge after it is possible: it is an actual terminal. Instead use the genuine reward on the block's far-start label
\[
             R(p)=\sum_{\ell=1}^{h-1}K_N^\ell 1_T(p).
                                                                    \tag{12}
\]
It is supported on the final expanded box, and \(0\le R\le1\) because a terminal is hit at most once and has zero outgoing row. This reward is not replaced by a class frequency. The useful bound is obtained only after the reference Green weighting of its true starting cells:
\[
 \sum_{c\ {\rm final\ expanded}}\frac{V_c}{u_c}\,\mu_c R
      \le (1+O(\Delta/L))\,w(G_N-I)(T)
      =(1+O(\Delta/L)) R_T .                                    \tag{13}
\]
Indeed the left is the sum of \(v(p)R(p)/u_c\), and \(v(p)/u_c=(1+O(\Delta/L))w(p)\) within each cell. Thus the final near-terminal cost is precisely an ordinary actual near-chain terminal cost, not merely the small total probability of one near arrival at an unrelated label.

## 3. Summing actual marked-block patterns and the additive errors

Fix a choice of near or far for each of the k selected visits. After the removal in §1, their block indices are strictly increasing. Start at the far-start state of the first selected block. Its initial measure is the actual \(\widehat\rho\), restricted either to the first true class tag (if far) or to its expanded box (if near). Starting in all such states on actual trajectories is legitimate for expected tuple count: every tuple determines its first block and its marked offset there. The short offsets ensure all these possible starting states are in a finite height range for fixed L. By the Markov property, the actual contribution after such a start uses only the genuine continuation kernels.

At a far-selected intermediate block, restrict the state to its true tag class and apply P to reach the next block. At a near-selected intermediate block, restrict its start to the expanded box and apply (7). Between selected blocks one can apply P any number of additional times, including zero after the first completing step. At a far-selected final block simply restrict to T; at a near-selected final block apply (12). These rules enumerate the retained actual tuples including the various possible marked offsets. They allow any later unselected visits. By separation, no tuple counted after §1 has two prescribed selected marks in one block. Conversely, for an upper bound one may permit long unselected continuations or other additional choices: they only add nonnegative terms.

We can discard patterns spanning more than \(N_0=C_J\log L\) successive actual P transitions between the first and last selected blocks. To see this, start from the entire actual \(\widehat\rho\) restricted to the extended height range, without imposing any marks. Its positive excess over w is arbitrary log-small by R28 (6). As in R29, comparison (6) for unrestricted cells gives actual survival for \(N_0\) P steps in this range at most
\[
       O(((1+\epsilon_L)\chi)^{N_0})+O_J(L^{-J})
\]
with a fixed \(\chi<1\), the row-sum bound of the reference \(P^+\). The true kernel P is merely substochastic and descending; every true error measure is propagated using its L1 contraction, not \(\chi\). Every selected last block is in the extended range, so all its intervening block starts must remain there. Bounding the number of selected tuples attached to any first state by the deterministic \(O_k(L^k)\) in the original mark range, and choosing \(C_J\) and the additive power larger, proves the claimed tail. This uses a count survival estimate, rather than an assertion that the actual near-run lengths are independent of later classes.

Now propagate the finite patterns of at most \(N_0\) steps by (6) and (10), and the exact restrictions of the positive reference measures. The starting upper reference weights are \(V_c^a/u_c\) for a far start and \(V_c/u_c\) for a near start, with relative \(1+O(\Delta/L)\) and arbitrary additive error. At a subsequent far-selected cell use its exact restriction fraction \(V_c^a/V_c\), resetting its reference label distribution to \(\mu_c^a\); at a near-selected cell the reference distribution remains \(\mu_c\). The chosen tag boxes' separation, including their expansions, guarantees that a near-mark step is not being applied to a class-restricted reference parent component from a different selected tag. Each intermediate near mark contributes a factor \(\zeta_L\) to the ordinary reference step. All subsequent unselected block transitions use (6). A final near reward is evaluated on the actual function (12) against the reference cell measure; no further distribution comparison conditional on that reward is needed.

For completeness, positive error measures under ordinary P or a restriction have L1 contraction at most one, under each selected kernel (7) at most h, and under the final reward at most one. There are at most \(k-1\) such selected kernels per pattern, so their total error amplification is at most \(h^{k-1}\), independent of the number of unselected steps. Reference row masses have a fixed contraction for all unselected steps, and (10) only makes it smaller. Thus per-pattern additive errors are \(O_{h,k,J}(N_0 L^{-J})\) after the input saving is chosen. There are only \(O_k((1+N_0)^k)\) patterns of the selected block indices with such length, and finitely many near/far choices; all these errors are absorbed by increasing the fixed input power. Relative factors \((1+\epsilon_L)^{N_0}\) are \(1+O(L^{-\epsilon_1})\) with some fixed \(\epsilon_1>0\). Consequently an upper reference Green sum over all lengths, with each intermediate near source step penalized by \(\zeta_L\), bounds each retained pattern class up to a bounded relative factor and arbitrary additive error. The use of the unrestricted starting measure and the L1 error bounds avoids any conditioning on an exceptional true far state.

## 4. Relative Green factors at the marked locations, including the final rare reward

The R29 exact positive-step upper Green formula for the triangular-with-loops matrix \(P^+\) gives, for separated cells,
\[
 G^+_{ij}=\sum_{n\ge1}(P^+)^n(i,j)
              =(1+O(\Delta/L))\,V_j/u_j\qquad(i-j\ge2).           \tag{14}
\]
The same formula remains valid on the extended range, since its derivation uses only the uniform \(V_j\sim\Delta_j\) and \(u_j\asymp L\). Any successive prescribed (possibly expanded) boxes consist of such separated cells. For a near-selected intermediate block the first completing step has kernel at most \(\zeta_L P^+\) in the reference comparison; summing that step and arbitrarily many further steps gives exactly \(\zeta_L G^+\). For a far-selected intermediate block the analogous Green step is \(G^+\), after the reference class restriction at the selected cell. This statement sums the **positive** number of block transitions between the selected blocks, not a Green kernel which counts staying at the same actual location as another selected visit.

Summing cell positions in the prescribed order now factors the upper estimate. A far-selected intermediate tag i contributes
\[
   \sum_{c\subset I_i}V_c^a/u_c=(1+O(\Delta/L))w(T_i).
\]
This is true also for the initial chosen block. A near-selected intermediate tag i contributes at most
\[
   \zeta_L\sum_{c\ {\rm expanded\ for}\ i}V_c/u_c
       \ll \zeta_L
       \ll L^{\alpha+\gamma_*-\theta}\,w(T_i),                   \tag{15}
\]
using the fixed broad original box, \(w(T_i)\sim\log(b_i/a_i)/\varphi(Q_i)\), and (11). This uses the whole class penalty, so no distributional hypothesis on the actual marked near labels is hidden in (15). A final far mark contributes
\(\sum_c v(T\cap C_c)/u_c=(1+O(\Delta/L))M_T\), irrespective of the thinness or irregularity of T. A final near mark contributes at most the right side of (13), not a whole unrestricted cell probability. All relevant products use the same fixed source measures and the genuine mark kernels of §§1--2.

If the final visit is far and at least one earlier selected visit is near, the resulting upper bound for that pattern class is
\[
     O_{k,h}(WM_T L^{\alpha+\gamma_*-\theta})+O_J(L^{-J}).
\]
If the final visit is near, the bound is \(O_{k,h}(W R_T)+O_J(L^{-J})\), with additional harmless saving for each earlier near-selected mark. Summing the finite near/far choices other than the all-far pattern, and paying the §1 removed tuples, proves (1) after choosing \(0<\epsilon<\theta-\alpha-\gamma_*\). The constant may depend on h, hence on the prescribed additive power, while the exponent \(\epsilon\) does not.

The terminal bound (3) is exactly the ordinary w near-chain estimate of R28 §6. For fixed \(\ell\ge1\) the ancestor expressions in the deepest label q are affine prime forms with pairwise distinct normalized intercepts of magnitude at most \(1/2\); the true companion \(q\pm2\) gives one additional nonproportional prime form (separating its two actual signs). The R28 uniform upper sieve gives \(O_\ell(L^{-2-\ell r}(\log L)^{C_\ell})\) on each actual terminal dyad. All longer prefixes have arbitrary log-small mass by its ordinary near-word sum. Summing the fixed short lengths and the covering dyads gives (3). This bound charges the **true** terminal condition in the last selected near block, and differs from the much larger ordinary near-surcharge on a generic prime dyad.

By (4), \(R_T/M_T=O(L^{-\eta}(\log L)^{C_0})\). Also W and \(M_T\) then have fixed inverse-log lower bounds, so the additive errors in (1)--(2) may be made relatively negligible. For the event conclusion, R29 gives \(\Pr(C_F\ge1)\sim WM_T\) under the stated rarity conditions on all nonfinal progression tags, since a final actual terminal cannot be repeated. On the same actual lineages,
\[
 0\le\Pr(C\ge1)-\Pr(C_F\ge1)
       \le\Pr(C-C_F>0)\le{\mathbb E}(C-C_F).
\]
The right side is \(o(WM_T)\) by (1), (3)--(4). This proves (5), without assuming Poisson higher moments for the arbitrary terminal subset or a uniform law on its individual elements.

## 5. What remains

R29's simple all-visit transfer discarded every near arrival on the whole encompassing box, giving a relative error only for product masses of inverse-log exponent below r. Here the intermediate genuine marked blocks are instead compared relatively with their true progression class costs, and the last genuine terminal condition pays an additional prime form. This reaches the natural unknown terminal scale, even in the presence of several rare intermediate tags. It does not manufacture prime endpoints. The actual mass \(M_T\) appears in the main and the unresolved independent positive lower is still required. Under finite twins all sufficiently high T are empty, consistently giving zero. If an existing cohort is substantially smaller than (4), the absolute R28 terminal near bound need not be relative to it; no such arbitrary-thin terminal comparison is claimed here.
