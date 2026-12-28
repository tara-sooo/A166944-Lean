# A joint renewal law on the actual prime trajectory: the exit label, the time, and all visited height bins

**External input and scope.** This is a paper consequence of [Round 21, one-step comparison (2)](../round-21/whole-first-passage.md), which uses [Hughes, Theorem 3](https://arxiv.org/html/2612.15815v1#S1.Thmthm3). We do not reprove that external preprint. Neither conjecture is assumed. Each path is one size-biased lineage in the actual factor tree of one actual starting prime. The comparison process is independent; the arithmetic path is not defined by independent draws. The result does not apply to the deterministic least-factor policy.

Let \(e(p)\equiv p\bmod6,\ e(p)=\pm1,\ p>3\), \(D(p)=p-2e(p)\) and \(K(p,q)=v_q(D(p))\log q/\log D(p)\). Stop at a true twin endpoint rather than following the swap. Start in the dyad \(X<p\le2X\) with prime weights proportional to \(\log p\). Set \(L=\log X,H=\log L,b=1/2-\eta\ (0<\eta<1/2)\). Total variation is the usual probability metric; using the full signed-measure norm only changes harmless factors. All child labels in a nonterminal step are at most \((p+2)/5\).

## 1. Resolved path above a threshold

For \(5\le Y\le X\), follow the path until the first prime \(Q\le Y\) or the first true terminal above \(Y\), whichever comes first; let \(N\) be the number of steps. Subdivide the interior log-height interval \([\log Y,L]\) into consecutive bins. First use constant width \(c=\log2\), apart from a last shortened bin if necessary. Record the bins visited **strictly after the starting prime and strictly before the exit**, and the exact exit label. A premature endpoint is recorded as the exit, not an interior point. Then:

1. The joint law of the occupied-bin set and \(Q\) is \(O_\eta((\log Y)^{-b})\) in TV from the occupied bins of a homogeneous unit-rate Poisson process on the **log-log-height axis**, independent of \(Q^*\sim\pi_Y\). Here \(\pi_Y(q)=(\log q/q)/m_Y,\ 3<q\le Y\), \(m_Y=\sum_{3<q\le Y}\log q/q\).
2. The joint \((N,Q)\) law is within the same error of
\[
       \big[1+\operatorname{Pois}(\log(\log X/\log Y))\big]\ \otimes\ \pi_Y .
                                                               \tag{1}
\]
A true terminal root has \(N=0\); it is included in the error, not discarded from the sample.
3. On the log-height axis \(u=\log x\), take instead widths \(\Delta=\min(\log2,u^{-\kappa})\), \(0<\kappa<b\). The full joint approximation in item 1 has error \(O_{\eta,\kappa}((\log Y)^{\kappa-b})\). With this probability error (and \(O(1/\log Y)\) for multiple Poisson events in a bin), the entire list of actual interior prime heights can simultaneously be matched in order to the list of Poisson positions: the ratios of actual heights to the corresponding *real heights* \(\exp(\exp t)\) are \(1+O((\log Y)^{-\kappa})\). No exact identification of a prime label at an interior position, or independence of its arithmetic residues, is asserted. The last label comparison is exact-label TV.

**Proof of the joint statement.** For a prime \(r\) let \(P_r\) be the law of its threshold exit and all the interior-bin records, including its own bin when it is above Y and nonterminal. Thus the true starting state at the top of the theorem has its initial top band omitted. Let
\[
 {\cal M}(x)=\sum_{3<r\le x}\frac{\log r}{r}P_r .
\]
The state space for all these measures may be a single countable space of finite bin sets and exit labels. At \(x=Y\) this is exactly \(m_Y\) times the empty recording with label law \(\pi_Y\).

Consider one bin \((x,e^\Delta x]\), \(u=\log x,\ 0<\Delta\le c\), and let \(I_j\) insert its label into the visited set. A nonterminal root in this bin has every child below \(x\), so this insertion does not erase or duplicate a visit. For any bounded test on the full recording, evaluate its integral after the insertion on the actual remaining path from each child. This is a single bounded test on the prime label, to which the weighted comparison (2) of Round 21 applies. The partial-interval version follows by partial summation in the upper endpoint, using the bounded-variation weight \(1/s\) truncated to \(1<s\le e^\Delta\): the absolute error is uniform \(O_\eta(u^{-b})\), not multiplied by \(\Delta\). Terminal roots in this bin have total harmonic weight \(O(1/u)\) by the usual twin upper sieve on its enclosing dyad. Uniformity in the whole path-reward test, including signed tests, gives in signed-measure norm
\[
 {\cal M}(e^\Delta x)-{\cal M}(x)
     = \frac{\Delta}{u} I_j{\cal M}(x)+O_\eta(u^{-b}).       \tag{2}
\]
The prime discreteness at the endpoints is allowed in this absolute error.

Normalize by \(u+\Delta\). The comparison update on \({\cal M}(x)/u\) is the positive contraction \((1-\theta_j)I+\theta_j I_j\) with \(\theta_j=\Delta/(u+\Delta)\). Its error is \(O_\eta(u^{-1-b})\). Consequently the total error after *any number of bins* is the sum of those errors, plus \(O(1/\log Y)\) from the initial mass. This is \(O_\eta((\log Y)^{-b})\) for constant logarithmic width and \(O_{\eta,\kappa}((\log Y)^{\kappa-b})\) for the stated shrinking bins; the one truncated final bin contributes no accumulation. These independent Bernoulli insertions are **exactly** the occupation indicators of the Poisson process because
\[
 \theta_j=1-e^{-\Delta t_j},\qquad
 \Delta t_j=\log(u+\Delta)-\log u .
\]
The probability that any bin contains two or more Poisson points is \(O(\sum_j(\Delta t_j)^2)=O(1/\log Y)\). The root dyad comparison with unweighted \(g=1\) has error \(O_\eta(L^{-b})\) and no random initial bin: after removing the initial record but not its first step, it gives \({\cal M}(X)/L\). Dividing by the true prime normalization instead of \(X\) is harmless by the PNT. The premature exit above \(Y\), including a terminal root, has probability \(O_\eta((\log Y)^{-b})\) from Round 21. On its complement \(N\) is one plus the number of occupied bins, proving (1). The proof simultaneously gives the version for harmonic starting input \(\pi_X\) with its own initial visit counted among these bins: the initial \(+1\) in the time formula is absent. A root sampled below \(Y\) then stops with time zero. Rounding cell comparisons or endpoints does not generate extra true transitions.

## 2. Actual final absorption: a joint local distribution, not just a central limit theorem

Write \(\mu_X\) for the joint law of (number of transitions to the first true terminal, exact terminal label), averaged over starting primes in \((X,2X]\). Let \(\lambda\) be the actual terminal limiting law of Round 21. Put \(\gamma=b/[2(1+b)]\). Then
\[
       \|\mu_X-\operatorname{Pois}(H)\otimes\lambda\|_{\rm TV}
                       \ll_\eta H^{-\gamma}.                       \tag{3}
\]
The same holds for harmonic starting input \(\pi_X\). In particular this tests **arbitrary moving sets of integer step counts and terminal primes**, not only the parity or a normalized continuous limit.

In (1) take \(\log Y=H^{1/[2(1+b)]}\). Continue by the true stopped transition starting at the exit prime; if already at a true terminal, no further step is needed. Markov kernels contract total variation. For comparison input \(\pi_Y\), the post-threshold time is at most \(C\log Y\), because all nonterminal branches descend geometrically; it may depend arbitrarily on its terminal label but is independent of the preceding comparison Poisson clock. For a Poisson random variable of mean \(T\ge1\), the TV distance to its translate by an integer \(a\) is \(O(|a|/\sqrt T)\) by unimodality and its largest atom. Changing the mean by \(d\ge0\) costs at most \(O(d/\sqrt T)\) by adding an independent Poisson of mean \(d\). These bounds change the entire time law, conditional on the continuation, into \(\operatorname{Pois}(H)\) for \(O((1+\log Y+\log\log Y)/\sqrt H)\). The true terminal law given harmonic starting input \(\pi_Y\) differs from \(\lambda\) by \(O_\eta((\log Y)^{-b})\), by Round 21. These errors give (3). No assertion of independence for the actual intermediate steps is used.

A useful smoothing strengthening: under either starting input, on the joint time/label space,
\[
       \|\mu_X-\operatorname{Pois}(H)\otimes\lambda\|_2
                         \ll_\eta H^{-1/4-\gamma}.                 \tag{4}
\]
Cut at \(Z=\exp(\sqrt L)\); the comparison through this threshold has TV error \(O_\eta(L^{-b/2})\), and its first clock is \(1+\operatorname{Pois}(H/2)\) (without the 1 for harmonic input). Use the harmonic-input version of (3) for the actual continuation from \(\pi_Z\). Its \(\ell^1\) error \(O_\eta(H^{-\gamma})\) is convolved along the time coordinate with \(\operatorname{Pois}(H/2)\), whose \(\ell^2\) norm is \(O(H^{-1/4})\). The vector Young inequality follows by summing unit-coordinate translates, so the bound is uniform even on infinitely many terminal labels. Removing the extra deterministic shift of one costs \(O(H^{-3/4})\) in \(\ell^2\): by the Fourier transform of Poisson, the integral of \(|e^{it}-1|^2 e^{-2H(1-\cos t)}\) is \(O(H^{-3/2})\). This proves (4).

## 3. A strong obstruction at a *fixed* prime: full binned paths are not typical samples of this law

An actual tree rooted at \(p\in(X,2X]\) has at most \(C L\) leaves counted with multiplicity; see Round 21 §3. All threshold path outcomes at this fixed prime can therefore realize at most \(C L\) different whole itineraries. Consider the model on constant-width log bins first. Suppose \(\log Y\le L^\alpha\) for a fixed \(\alpha<1\) and choose a fixed \(\alpha<\rho<1\). In the bin range \(u=\log x\in[L^\rho,L]\), counts of independent Bernoulli occupations have mean \((1-\rho)H+O(1)\), and every success probability is at most \(O(L^{-\rho})\). A Chernoff lower-tail bound costs at most \(e^{-c_\rho H}\). Otherwise any *one given configuration* of all bins in this range has probability at most \((C L^{-\rho})^{(1-\rho)H/2}\). The total comparison mass of all the configurations feasible for any single genuine root is consequently \(o(1)\), uniformly in the root. Hence its conditional full-itinerary law is at total variation \(1-o(1)\) from the Poisson itinerary, even though the ensemble law is within \(o(1)\) whenever \(Y\to\infty\). The conclusion holds for all those roots, not a constructed exceptional prime.

For fixed \(0<\alpha<1,\ Y=X^\alpha\), the same argument using configurations with at least two internal successes gives the lower bound \(1-\alpha(1+\log(1/\alpha))-o(1)>0\), since each such configuration has probability \(O_\alpha(L^{-2})\). Neither lower bound uses any assumption about the number of twin pairs. They concern the **whole itinerary**, not merely the pair (depth, terminal). Knowing this difference is important before interpreting high-precision first passage as information about new cycles: the usual Pratt genealogy \(p\mapsto p-1\) has the same version of (2), even though its sole terminal label is 2.
