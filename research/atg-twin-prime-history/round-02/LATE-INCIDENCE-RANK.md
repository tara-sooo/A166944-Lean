# Actual late-prime incidences versus the real rank of pooled boundary histories

Use the fixed ATG branch, the genuine least policy and cut convention of `chen-boundary-bridge.md` and `blind-cofactor-horizon.md`. This note is about arithmetic observations over a finite family of intervals. No full-field independence, CRT simulation, or algorithm for factor search is assumed. The result is an actual simultaneous finite-place/archimedean **matrix norm bound** for the incidence of late primes and the relative boundary histories. It gives an adaptive-rank alternative, different from fixed-list prediction in `audit-deep-place-capacity.md`. It is not a contradiction to complete absorption.

## 1. One real matrix connecting the two sides

Use \(L=\log X,H=\log L,w\asymp\sqrt X\). Fix absolute positive constants \(c_*,C_*\), and define the common large-prime palette
\[
 \mathcal U=\{u\text{ prime}:c_*w\le u\le C_*wL\},\quad
 \mu=2\sum_{u\in\mathcal U}1/u=O(H/L).
\]
The palette may dominate the individual genuinely unqueried ranges on different cuts; we will use positivity of the incidences, not assume every palette prime is unqueried on every cut.

Let \(I\) be a real interval containing \(O(X)\) consecutive integers, and \(S\) a set of \(s\) distinct multiples of 6 of diameter \(O(kw)\), where \(k\le X^b\) for fixed \(0<b<1/4\). Put the entries of **one** real matrix
\[
 K[x,d]=\sum_{u\in\mathcal U}
   (\mathbf1_{u\mid x+d-1}+\mathbf1_{u\mid x+d+1}-2/u),
 \quad x\in I\cap\mathbb Z,\ d\in S .
\]
The subtraction is merely the mean of the two exact residue classes, not a replacement of \(x+d\) by an independent random residue. Then
\[
 \boxed{\quad \|K\|_{\rm op}^2\ll XL+s wL.\quad} \tag{22}
\]
Here the real norm acts between ordinary Euclidean spaces indexed by the **actual translation integers and the actual relative-offset coordinates**. In particular this is one inequality for all coefficients on both axes, not one height/comparison chosen separately for each prime. At each prime the entries retain its exact \(\pm1\) incidences.

**Proof.** On a dyadic prime box \(U\le u<2U\) and for any complex vector \(a=(a_d)\), define
\[
 A_u(r)=\sum_{d,\sigma\in\{-1,1\}:d-\sigma\equiv r\ (u)}a_d .
\]
The function of \(x\) for this prime in \(Ka\) is \(A_u(-x)-2(\sum_d a_d)/u\). Parseval gives for its nonzero Fourier coefficients total squared weight at most \(u^{-1}\sum_r|A_u(r)|^2\). Here all integer shifts \(d-\sigma\) are distinct, since different \(d\)'s differ by at least six. Expand this squared norm and sum over the primes in the box. The diagonal contributes \(\ll \|a\|_2^2/L\), by the prime upper bound in one dyadic interval. An off-diagonal pair of shifts can coincide modulo only \(O(1)\) such primes: their nonzero difference has size \(O(kw)=O(X^{1/2+b})\) and every prime considered is \(\gg\sqrt X\). Thus all off-diagonal absolute contributions are at most \(O(U^{-1}(\sum_d|a_d|)^2)\). Altogether
\[
 \sum_{U\le u<2U}\sum_{h=1}^{u-1}|\widehat A_u(h)|^2
       \ll (L^{-1}+s/U)\|a\|_2^2,
 \qquad\widehat A_u(h)=u^{-1}\sum_r A_u(r)e(-hr/u).
\]
The nonzero reduced fractions \(h/u\) across these different primes have spacing at least \((2U)^{-2}\) modulo 1. The [Montgomery–Vaughan additive large sieve, Theorem 1](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=1), by duality, bounds the squared norm of their exponential synthesis on a real interval of length \(N\) by \(O(N+U^2)\) times this Fourier coefficient square sum. Since \(U\gg w\), \(N=O(X)=O(U^2)\). Thus the operator norm of this box of \(K\) is
\[
 \ll U/\sqrt L+\sqrt{sU}.
\]
Add these norms over the dyadic boxes from \(c_*w\) to \(C_*wL\); both terms are geometric in \(U\). The result is \(O(w\sqrt L+\sqrt{swL})\), proving (22). Restricting rows to lattice points or a smaller actual subset preserves the bound. This proof uses only actual Fourier coefficients of the true residue indicators and the real-coordinate interval length. It also shows why independent CRT phases are unnecessary.

A related **physical displacement** version inserts weight \(w/u\) into the sum defining \(K\), and uses \(\mu'=2\sum_{u\in\mathcal U}w/u^2=O(1/L)\) for centering. The same proof on each box gives norm \(O(w/\sqrt L+\sqrt{sw^2/U})\); the constant first term sums over \(O(H)\) boxes, the second is geometric. Thus
\[
 \|K'\|_{\rm op}^2\ll XH^2/L+s w. \tag{23}
\]
At a true high least-crossing site \(v\), a composite neighbor with least-side factor \(q\) and large cofactor \(u\in\mathcal U\) satisfies \(w/u=wq/(v\pm1)\asymp q/w\). Therefore the positive finite-place contribution of \(K'\) measures the actual last-edge displacement as a fraction of \(w\) (up to universal constants). This is a physical weighted alternative to unweighted incidence. We use (22) rather than (23) below, so no assumption that the average crossing length is a positive fraction of \(w\) is needed.

## 2. Adaptive rows, actual congruence incidence and a nuclear-norm inequality

For each real base \(x\) let a selection of at most \(k\) relative sites \(d\in S\) be given; the selections may depend arbitrarily on \(x\). More generally let \(V[x,d]\in[0,1]\) be their weighted-average selection profiles, with row sums at most \(k\). Let \(m_x\ge0\) denote actual pooled weights. Define \(M=\operatorname{diag}(m_x)V\), and let \(r\) be its real rank. Suppose the row supports have size at most \(k_1\) each. Choose \(r\) basis rows of the nonzero rows of \(M\). Their union contains the support of every other row, so after zero columns are removed one has \(s\le r k_1\). This remains true for the averaged profiles; it does not assume independent choices or a dictionary of possible rows known beforehand.

Whenever \(M[x,d]>0\), suppose actual position \(x+d\) carries at least one prime in \(\mathcal U\) on one of its two neighbors. Then \(K[x,d]\ge1-\mu\). If the total selected weight \(\sum_{x,d}M[x,d]\ge c k\sum_xm_x\), with fixed positive \(c\), this gives
\[
 \langle M,K\rangle\gg k\|m\|_1.
\]
On the same matrices, the Frobenius norm satisfies \(\|M\|_F^2\le k\|m\|_2^2\), because \(V[x,d]^2\le V[x,d]\). The nuclear norm (sum of singular values) is at most \(\sqrt r\|M\|_F\), and duality with the operator norm in (22) bounds the same pairing. Consequently, writing \(N_{\rm eff}=\|m\|_1^2/\|m\|_2^2\) for the effective number of physical bases,
\[
 \boxed{\quad
       \frac{k N_{\rm eff}}{X}\ll r L+\frac{r^2 k_1 L}{w}.
       \quad} \tag{24}
\]
For (23), replace the selected-weight lower condition by a lower bound \(\gg k\tau\|m\|_1\) on the same weighted physical displacement pairing after centering. Then one obtains \(\tau^2 k N_{\rm eff}/X\ll r(H^2/L+rk_1/w)\). These are explicit real rank/height *burdens* associated with positive finite incidences, not a universal contradiction for arbitrary sparse matrices. The use of actual adaptive row rank in (24) is materially different from averaging over a fixed proposed list of tail vectors.

## 3. Pooled true boundary histories: obtaining the hypotheses without bounded cutoffs on all primes

Assume there are finitely many twins and take the actual cut-root population in the good slabs, of total macroscopic mass \(\gg Xw/L^2\) as in the established Chen or protected-root constructions. Continue every path by the same real least rule, through separated cuts
\[
 J_j=J-j\cdot6\lceil 2w/6\rceil,\quad 0\le j\le k,
 \qquad k=\lceil X^b\rceil,\quad 0<b<1/4.
\]
Trim macro endpoint bands of width \(O(kw)=o(X)\) where appropriate, or choose the protected/root envelope in a padded slab. Every relevant crossing source remains of size comparable to \(X\). Under twin finiteness all these real boundary crossings exist. For a given initial cut \(J\), denote by \(m_j(J,v)\) the physical inflow of the population at its actual crossing \(v=b_j\) over cut \(J_j\). Fix any \(\epsilon>0\), and any \(1\le U\le L^{2-\epsilon}\). If a positive proportion of the original mass has all its crossings (including the first) at inflow at most \(U\), restrict to precisely this subpopulation. We prove a polynomial-rank lower bound for its real pooled relative-tail matrix. If not, the alternative is genuine deep congestion: a nonvanishing mass of roots passes through a physical crossing whose inflow exceeds \(U\).

First we verify the availability of actual **late** cofactors in nearly every boundary observation of the restricted population. Write \(q_j\) for the true least crossing label, \(Q=w/L\), and \(T_J=\lfloor\sqrt{J+3w+1}\rfloor\). All least-policy decisions along this whole descending horizon require only primes at most \(T_J\), by the elementary square-root criterion in the blind-cofactor note. For every fixed \(j\) the total number of *physical* cut-site pairs \((J,b_j)\) with \(q_j<Q\) is \(O(Xw/L^4)\): per prime, a single pin and two-neighbor roughness upper sieve bound the macroscopic sites by \(O(X/(q(1+\log q)^2))\); a site crosses for \(O(q)\) cuts, and summing over primes \(q<Q\) gives the displayed bound. Inflow at each is at most \(U\) in the restricted population, so their mass is \(O(UXw/L^4)=o(Xw/L^2)\), uniformly in the depth.

For \(q_j\ge Q\), any composite neighbor is a semiprime because \(Q^3\gg X\); there is at least one such neighbor under twin finiteness. Its larger prime factor \(u\) lies in \([c_*w,C_*wL]\). We need not assume every cut in the entire long horizon avoids prime squares. If this larger factor were at most \(T_J\), write the neighbor as \(ur=b_j\pm1\), \(r\le u\). Then
\[
 0\le u^2-ur\le T_J^2-(b_j-1)=O(kw),
 \qquad u-r=O(k)
\]
because \(u\gg w\). The possible macroscopic pairs \((u,r)\) with such a difference number \(O(wk)\) even counted as integers; this includes squares. For each fixed depth \(j\), a site associated to such a pair belongs to at most \(O(w)\) crossing cuts \(J\). Thus the total number of these potentially non-late physical cut-site pairs is \(O(Xk)\), without counting every repeated root separately in the arithmetic. Multiplying by the subpopulation's inflow cap gives mass \(O(UXk)=o(Xw/L^2)\), since \(UkL^2/w=o(1)\). It follows that, averaged over all \(k\) later depths and this actual subpopulation, a fraction \(1-o(1)\) of observations are high crossings carrying a genuinely **unqueried** factor \(u>T_J\) in the common palette. Other palette primes need not be unqueried. We have neither paid a loss for squares on every cut in the whole horizon nor assumed that all high sites are normal one-prime-side exits.

Now pool all cut-root records at the same first physical crossing \(x=b_0\). Put \(m_x\) equal to their mass. For each such record take the later relative offsets
\[
 d_j=b_j-b_0
\]
only at the good high, genuinely late-positive crossings just proved; put \(V[x,d]\) equal to the fraction of its pooled records containing that offset. In any one record the later sites are distinct (separated cuts give strict separation) and each is a multiple of six. So row entries lie in \([0,1]\), row sums are at most \(k\), and
\[
 \sum_{x,d}m_x V[x,d]=(1-o(1))k\sum_x m_x .
\]
Every positive entry represents the exact same physical integer \(x+d\) for that row and offset. It carries at least one late prime for the record in question, hence the corresponding entry of the common incidence matrix is at least \(1-\mu\). No conditional stochastic assumption at a merged path is made.

**Support and effective base mass.** For a fixed \(b_0\), its least label is fixed, and all initial cuts yielding this crossing lie in one interval of length at most \(w+1\). The entire subsequent uncut path is the same. Thus at each subsequent depth \(j\) the possible crossed-cut parameters vary in an interval of length at most \(w+1\), shifted by the fixed \(j\)-spacing. The true crossing intervals of different edges on this path are disjoint; high labels have crossing intervals of length at least \(Q-1\). The number of high crossing sites intersecting the cut-parameter interval is therefore \(O(1+w/Q)=O(L)\), including the intervals only partially inside at its two ends. This bounds the union of the retained row offsets over all cuts and roots sharing \(b_0\) by \(k_1=O(kL)\). All offsets across the matrix lie in a range of size \(O(kw)\), so the difference bound used in (22) applies. Moreover \(m_x\le O(wU)\), because at each of those first cuts the shared physical crossing has inflow at most \(U\). If \(\mathcal M=\sum_xm_x\gg Xw/L^2\) is this subpopulation's mass, then
\[
 N_{\rm eff}\ge \mathcal M/(CwU)\gg X/(UL^2).
\]
These two facts handle the real variation of later boundary positions with the sliding cut; in particular we do not pretend there is one unique tail vector per first paid coordinate.

Apply (24) to this physical pooled matrix. If \(r=\operatorname{rank}_{\mathbb R}V\), it forces
\[
 \frac{k}{UL^2}\ll rL+r^2 kL^2/w.
\]
If \(r<c k/(UL^3)\) for a sufficiently small fixed \(c>0\), the first term contradicts the inequality, since the second has ratio \(O(k^2/(UwL^2))=o(1)\) to the left side for \(b<1/4\). Hence
\[
 \boxed{\quad \operatorname{rank}_{\mathbb R} V\gg k/(U L^3).\quad} \tag{25}
\]
For \(U\le L^{2-\epsilon}\) and \(k=\lceil X^b\rceil\), this is a polynomial real rank lower bound. All rows are actual pooled relative boundary observations indexed by first *physical* paid positions, with no copies for different primes, trajectories, elapsed times, or origins. Rank cannot be reset separately for each late prime. If one could prove that a positive-proportion moderately congested absorbing population has rank smaller than (25) in this same representation, it would contradict the finite/real comparison without requiring arbitrary prediction error bounds.

This gives a deep congestion versus **actual relative-history matrix rank** alternative, not an entropy statement about a prescribed predictor. Complete absorption has not been shown to force the low-rank alternative or to exclude deep congestion. The inequality tolerates arbitrary adaptivity in the real positions and weights, through their common row rank and actual inflow, rather than replacing their high prime residues by independent phases. It remains conditional on having the stated cut-root supply and a positive-proportion capped population; the fixed field and prime-incidence estimates themselves are unconditional. Neither a true terminal on unbounded scales nor twin-prime infinitude is proved.

## 4. Finite check and supply normalization

The standard-library script `check_late_rank.py` builds small actual least-label interval graphs from their prime incidences, records serial crossings, verifies genuinely late labels \(u>T_J\) at the selected high endpoints, and computes the exact rational rank of the pooled row-count matrix. The finite controls use a closer top band and cut spacing than the asymptotic theorem to obtain nonempty serial crossing families; imposing the long asymptotic spacing at these small scales instead gave no complete trajectories in the tried cases. For \(w=400,1000,2000\) the closer-spacing control counts respectively 690,1723,741 records and 457,1286,1112 selected late observations. The exact ranks are 24,41,40, and offset-union sizes 24,44,62. The maximum observed pooled row supports are 2,2,3; the raw counts satisfy both predicted support-versus-rank and Frobenius-versus-mass inequalities. Multiple records reuse the same large prime, as expected. Neither these practical scales nor their chosen root bands establish the asymptotic incidence density. See `late-rank-results.json`.

The lower mass in (25) is that of the original protected cohort or the separately localized rough Chen starts of order \(Xw/L^2\), rather than only a subpower-of-log smaller special fork cohort. If the lower mass is \(Xw/L^{2+o(1)}\), the same proof gives an additional \(L^{o(1)}\) loss in the denominator of the rank bound, with the corresponding cap margin. No lower bound for an arbitrary smaller cohort is implied.
