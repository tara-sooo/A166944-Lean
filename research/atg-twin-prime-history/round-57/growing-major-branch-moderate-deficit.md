# R57: growing genuine major branches with a common moderate deficit

Paper argument using the stated Hughes Theorem 12/Lemma 14 through R21 and R55, and R55's fixed Gaussian/moment estimates. This constructs an actual prime parent population in which the complete first-generation major factors, not separately sampled paths, have a simultaneous centered deficit. The residual *whole* cofactor is estimated on those same roots with a positive exceptional bound. The number of major factors grows at order \(\log\log X/\log\log\log X\), whereas the earlier R52 tuple construction required fixed arity and assumed a good-label supply. No new twin terminal or lower at a fixed fractional log deficit is deduced.

## 1. Statement and choice of actual observable

Write \(D(p)=p-2e(p)\) with \(e(p)=\pm1\) the sign of a prime \(p>3\) modulo six. Let \(G\) be a fixed completely additive function on units modulo six with
\[
 |G(q)|\ll\log q,\qquad G(q)-G(D(q))=O(1),\qquad
 c_G=0,\qquad \sup_{q\in E}|G(q)|<\infty ,
\]
where \(E\) is the true terminal prime set and \(c_G\) the R04 log slope. Assume its R55 Gaussian limit has positive variance. Under the finite terminal alternative one can take \(G=F-c_F\log\) for the actual occurrence count \(F\) of the internal label 23, using R55's positive variance theorem. Without that alternative one can instead take the R56 terminal-compensated observable \(G=F-a_Y(\log-B_Y)\) at a sufficiently large fixed \(Y\): its shift discrepancy is \(O_{F,Y}(1/q)\), and it cannot be proportional to log, as it has slope zero but \(G(5)=-a_Y\log5\ne0\). R55 positivity and Gaussian then apply; the deficit in this case is for the compensated coordinate, not asserted to be a deficit from \(c_F\log\) itself.

Put
\[
 L=\log X,\qquad H=\log L,\qquad
 k=\left\lfloor\gamma H/\log H\right\rfloor ,
\]
where \(\gamma>0\) is any fixed constant, and fix \(19/20<\tau<1\), for instance \(\tau=49/50\). For all sufficiently large \(X\) we will produce at least
\[
                 \boxed{X L^{-(\,2-\tau+2\gamma+o(1)\,)}}              \tag{1}
\]
actual primes in \((X,2X]\), in the sense of a lower with the indicated exponent (a fixed positive constant can be absorbed in the \(o(1)\)). Each has
\[
 D(p)=a q_1\cdots q_k,\quad
 q_i\ \hbox{distinct true primes},\quad
 \log q_i\asymp L/k,\quad
  \log a\asymp L^\tau                                  \tag{2}
\]
and each of these actual major children has \(G(q_i)\le-c_0\sqrt{\log q_i}\), for a fixed \(c_0>0\). All remaining child occurrences occur inside the actual cofactor \(a\) and its complete genealogy. Moreover, for each fixed \(0<\eta<(1-\tau)/2\), almost every one of the discovered rows satisfies
\[
       |G(a)|\le L^{1/2-\eta},\qquad
       \boxed{G(p)\le-c_1\sqrt{kL}
              \le -c_2\sqrt{L\log L/\log\log L}} .                      \tag{3}
\]
Constants may depend on \(\gamma,G\). In particular the actual combined deficit exceeds the fixed central-limit scale by an explicit growing factor. This is a simultaneous subtree event of true parents; its strength does not come from counting many tuples at one parent.

## 2. Harmonic supply of the actual growing products

The R55 positive-variance Gaussian law implies the following uniform ordinary supply: for every sufficiently large lower log endpoint \(v\), a fixed positive fraction of the reciprocal prime mass in \((e^v,2e^v]\) consists of genuine primes \(q\) satisfying \(G(q)\le-c_0\sqrt{\log q}\). For example take a closed interval strictly below a negative fixed threshold in the limiting Gaussian and choose \(c_0\) smaller than that threshold in absolute value. The ratio between \(\sqrt{\log q}\) and \(\sqrt v\) tends to 1 uniformly. Convergence as \(v\to\infty\) means this bound holds simultaneously over all \(v\ge v_0\), with no moving moment order. PNT gives the mass of each complete dyad \(\asymp1/v\).

For \(1\le i\le k\), use mutually separated centers
\[
       t_i=1/k+(i-(k+1)/2)/(4k^2),\qquad \sum_i t_i=1 .
\]
For each \(i<k\), choose a good prime \(q_i\) in the log interval
\[
                  [t_i L-L/(100k^3),\,t_i L+L/(100k^3)] .
\]
The harmonic mass in each interval is \(\gg k^{-2}\), by summing complete dyads and the preceding supply; all widths tend to infinity. After these \(k-1\) choices, choose a good prime \(q_k\) in the log interval defined by
\[
 L-3L^\tau\le \sum_{i=1}^k\log q_i\le L-2L^\tau .
\]
Its interval has length \(L^\tau\) and lies within \(L/(25k^2)\) of \(t_kL\) for all sufficiently large X: the previous deviations sum to at most \(L/(100k^2)\), and \(L^\tau=o(L/k^2)\). All the component intervals, including this last variable interval, are disjoint. The reciprocal mass of good last choices is \(\gg k L^{\tau-1}\), uniformly in previous choices, by the same full-dyad bound.

Let \(\mathcal D\) consist of the actual products \(d=\prod_i q_i\) of these choices. Since the component intervals are disjoint, a product determines the tuple uniquely. Thus
\[
 s_X=\sum_{d\in\mathcal D}1/d
       \ \gg\ (c/k^2)^{k-1} k L^{\tau-1}
       \ \ge\ L^{-(1-\tau+2\gamma+o(1))}.                       \tag{4}
\]
Every \(d\) lies in \([X e^{-3L^\tau}, X e^{-2L^\tau}]\), has exactly \(k\) distinct prime factors, and its least factor exceeds \(\exp(c'L/k)\). For any \(N\in[X-2,2X+2]\), if \(d\mid N\) then \(N/d\le3e^{3L^\tau}<\min_{q\mid d}q\). Moreover if a different \(d'\in\mathcal D\) divided the same \(N\), then \(d'\) would have an extra prime factor at least \(\exp(c'L/k)\) which would have to divide \(N/d\); impossible. The same uniqueness holds for all \(N\le3X\). Thus
\[
                    J(N)=\sum_{d\in\mathcal D}1_{d\mid N}\in\{0,1\}
                        \quad(1\le N\le3X).                         \tag{5}
\]
No tuple-count power, let alone a growing one, multiplies the weight in the next step.

## 3. The marked transfer has a growing-factor range here

It would not be legitimate to apply R55 transfer (1) by substituting a growing arity for its fixed \(k\). Instead verify the first-mark proof directly in this separated situation. Use the *entire single ordered list* of bands of Hughes Theorem 12/Lemma 14 as in R55 transfer §1: \(\vartheta=1/4,\kappa=1/20\) and consecutive bands with log endpoints \(v_i,2v_i\), \(v_{i+1}=16v_i\), starting at \(L^\kappa\). Their reciprocal prime mass is
\[
            \Delta H+O(1),\qquad \Delta=1/20.
\]
All their primes are below \(\exp(O(L^{1/4}))\), whereas every prime in every product \(d\in\mathcal D\) exceeds \(\exp(c'L/k)\). So every tag is disjoint from *all* marker bands without partitioning the list by \(k+1\), unlike general fixed-tag transfer. Set the Cramér cutoff \(w=L^B\) with fixed B as required by the external theorem. Let \(K_0\) be its fixed marker count, and use its first-\(K_0\)-occupied-band partition. For a representation \(N=m h\), with \(m\) the marked product, (5) gives \(J(N)=J(h)\), as all \(d\) are coprime to \(m\). The corresponding complementary weight is explicitly \(J(h)\rho_T(h)\) from Lemma 14, multiplied if required by a unit character on \(h\); it is bounded by one on the required support \(h\le3X\); outside this support set it to zero. The required class modulo six can be imposed by the same finite characters on \(m,h\) as in R55 §1, putting the character of \(m\) into \(\xi(m)=\prod_{\ell\mid m}\xi(\ell)\). Theorem 12 bounds the sum of absolute discrepancies over individual \(h\), so this arbitrary bounded complementary weight is admissible. Thus the original Theorem 12 second inequality applies to the identical marked products and a uniformly bounded complementary weight. Sum the \(H^{O(K_0)}\) choices of marker bands. Its arbitrary fixed-log discrepancy gives \(O_A(X L^{-A})\) for any fixed A, using the original fixed parameters. This does not require a growing-arity version of the theorem.

For missing markers, fix \(d\in\mathcal D\), put \(N=d v\), and now denote the free variable scale \(V=X/d\). It satisfies \(\log V\in[2L^\tau,3L^\tau]\). If fewer than \(K_0\) bands are occupied, all but at most \(K_0-1\) forbid the zero residue of \(v\) at their primes; the omitted band's total reciprocal mass is at most \(O(K_0)\). The true prime condition \(d v+2e\) forbids a different residue at those primes. Use the same dimension-at-most-two positive upper sieve on \(v\) as R55 §1, up to a small fixed power of \(V\), above every marker prime. There are no factors of \(d\) in this sifting range, so the prime-form singular correction from them is absent (even \(d/\varphi(d)=1+o(1)\) uniformly). Sum the \(H^{O(K_0)}\) possible exceptions. The log-weighted prime loss per \(d\) is
\[
       \ll (X/d)(L/\log V)L^{-\Delta+o(1)}
          \ll (X/d)L^{\,1-\tau-\Delta+o(1)} .
\]
Since \(\tau>1-\Delta\), this is a relative power saving. On the ordinary Cramér model the same calculation, with only the primes up to \(w\) testing the shifted residue and their normalization canceling that product, lacks the factor \(L/\log V\). The possible squared-marker defect is negligible by integer counting multiples of marker squares: for every \(\ell\) in a marker band the free interval is exponentially longer than \(\ell^2\), and the summed reciprocal-square and rounding errors are exponentially small powers of \(L\). The log factor on the true prime count is harmless. All these estimates sum against the actual \(1/d\) weight without any growing combinatorial loss.

On the bare model, for each \(d\) all its prime factors exceed \(w\). The sign class \(d v=-e\bmod6\) fixes one reduced class for \(v\). At each \(5\le\ell\le w\) the single prohibited residue of \(d v+2e\) is canceled by the Cramér normalization. The density \(1/6\) at the two initial primes is normalized by 3. The actual interval in \(v\) has length \(X/d\) up to endpoint \(O(1)\). Truncate inclusion-exclusion at consecutive orders of size \(H\), as in R04 (4); the interval \(\gg e^{2L^\tau}\) absorbs its arbitrary-log rounding and truncation errors uniformly in \(d\). The main log-weighted model per sign is \(X/(2d)\) with arbitrarily small relative inverse-log error. Adding signs now gives the genuine prime sum
\[
 \boxed{
 \sum_{X<p\le 2X,\ p\ {\rm prime}}\log p\, J(D(p))
       = X s_X(1+O(L^{-\xi}))+O_A(XL^{-A}) }
                                                                    \tag{6}
\]
for some fixed \(\xi>0\) (decrease \(\xi<\tau+\Delta-1\)). Prime powers in applying the von Mangoldt version are negligible because \(J\le1\). This verification is entirely within the fixed-band input; only the support of the bounded β weight changes.

Choose \(A>1-\tau+2\gamma+1\) in (6). The lower (4), uniqueness (5), and \(\log p\asymp L\) give count \(\gg X s_X/L\). Every counted parent is nonterminal and all its actual prime factors except those inside cofactor \(a\) are the indicated \(q_i\). In particular no additional child of log height comparable to \(L/k\) can coexist with the tuple, and none of the \(q_i\) repeats. The full branching recurrence for \(G\) is applicable. This already proves the all-major structure and (1)--(2) with no condition on the arithmetic residual.

## 4. The whole residual is typically centered on those same roots

First establish a positive ordinary integer bound using only R55's fixed prime moments. For each fixed positive integer \(m\) and all \(T\to\infty\), on the ordinary integers coprime to six,
\[
 \sum_{T/2\le n\le3T}|G(n)|^{2m}\ll_{G,m} T(\log T)^m.          \tag{7}
\]
Indeed \(|G(n)|\le\sum_{q\mid n}v_q(n)|G(q)|\). Expand its \(2m\)-th power by partitions of the positions into classes for distinct prime labels. For a class with size \(j\), expand
\[
        v_q(n)^j=\sum_{\ell\ge1}
            (\ell^j-(\ell-1)^j)1_{q^\ell\mid n}.
\]
All coefficients are nonnegative. The integer count for distinct prime powers \(q_i^{\ell_i}\mid n\) in the containing interval is at most \(3T/\prod_i q_i^{\ell_i}\) (if the product exceeds \(3T\) it is zero). For each label its convergent local sum is \(O_j(1/q)\). R55's fixed absolute even prime moment bounds and interpolation show \(E_{\pi_v}|G(q)|^j\ll_{G,j}v^{j/2}\) for every fixed \(1\le j\le2m\). Summing the reciprocal prime dyads with Mertens weights gives \(\sum_{q\le3T}|G(q)|^j/q\ll_{G,j}(1+\log T)^{j/2}\). Drop distinctness in the resulting nonnegative upper bound. The product over the classes therefore has exponent \(\sum j/2=m\). This proves (7), including repeated actual factors, without invoking independent integer children or asserting an asymptotic for this integer law.

Fix the same discovered population, and any prescribed fixed \(\eta\in(0,(1-\tau)/2)\). For each fixed \(d\in\mathcal D\) the possible real cofactor \(a=D(p)/d\) lies in \([V/2,3V]\), \(V=X/d\). By (7) and Markov the total number of *all integers* \(a\) in this interval with \(|G(a)|>L^{1/2-\eta}\) is
\[
          \ll_m V\, L^{-m(1-\tau-2\eta)}.
\]
For fixed \(d,a\) there are at most two candidate parents \(d a\pm2\); ignore their primality for this upper bound. Sum \(d\) using \(s_X\). The bad count is \(\ll_{G,m} X s_X L^{-m(1-\tau-2\eta)}\), smaller than the positive prime lower \(X s_X/L\) from (6) by any prescribed fixed log power, after choosing a *fixed* large \(m\). Thus the discarded rows are negligible on the actual selected parents. Their cofactor law was never replaced by a uniform law for a lower bound.

On the rest, using all arithmetic multiplicities,
\[
 G(p)=\sum_{i=1}^kG(q_i)+G(a)+O(1)
       \le -c_0\sum_i\sqrt{\log q_i}+L^{1/2-\eta}+O(1)
       \le -c_1\sqrt{kL}.
\]
This proves (3). Notice that the uncentered residual could have size \(O(L^\tau)\), exceeding the entire target deficit. Bounding only its raw arithmetic size, as in the earlier full-major-branch lemma, would not prove this comparison.

## 5. Scale limitation and genuine advantage over a fixed CLT

A fixed CLT already implies positive mass of each fixed standardized deficit, and a slow diagonal gives some \(\omega(1)\sqrt L\) deficit at inverse-log density. The present gain is different: it proves an explicit moderate deviation with genuine growing *simultaneous full-major-branch conditions*, while paying every remaining branch of the cofactor at a much finer centered error. It does not give a fixed fractional slope decrease, or even \(L^{1/2+\epsilon}\) for fixed \(\epsilon>0\), on such a population. In the finite terminal alternative that would be needed to contradict the existing arbitrary fixed moments (R56) at inverse-log density. Under finite terminals the new moderate deviation is consistent with the normal fluctuation tail; for a Gaussian, the cost of this size of standardized deviation is itself only \(L^{-o(1)}\).

There is an arity constraint independent of the marked input. On any unit integer neighbor \(N\le3X\), require at least \(j\) distinct prime factors in one broad common log-height range \([a_0 L/j,b_0 L/j]\), with fixed \(0<a_0<b_0\) and \(L/j\to\infty\). By counting the actual unordered divisor products and Mertens, the number of such \(N\) is at most
\[
     3X\sum_{q_1<\cdots<q_j\ {\rm in\ range}}1/(q_1\cdots q_j)
           \ll X\, C^j/j!.
\]
Each gives at most two candidate parents. Consequently if \(j/(H/\log H)\to\infty\), this count is smaller than \(X/L^A\) for every fixed \(A\), before the prime condition or any charge restrictions are imposed. Thus the order of the growing comparable arity in (1)--(3) is the largest possible for this strategy on inverse-log-dense prime populations. Growing to the much greater \(j\) required to force a polynomial-log improvement over \(\sqrt L\) from ordinary Gaussian fluctuations of comparable branches would incur a forbidden rarity already on integers.

For Ford/Collatz comparison, the useful feature is an actual common decomposition with all the chosen branches recognized simultaneously and a bounded indicator, followed by a quantitative control of the whole arithmetic residual, not an unrelated lower for a resampled path. The inverse Collatz construction has a congruence-valid family and uses entropy to amplify its size. In this forward prime construction the harmonic volume of comparable many actual factors has the explicit factorial restriction above. The external marked transfer bypasses general fixed-arity limitations only because the large tags are disjoint from every marker band and the true per-neighbor product indicator is bounded. It does not supply primes from an arbitrary inverse word.

**Status.** Positive moderate-deviation supply with genuine all-major-branch control is proved in the stated external-input range, but no new high endpoint follows. The missing rare low-count region remains beyond this particular arity mechanism, not a consequence of the usual fixed CLT or of a naive growing-arity invocation of R21.

## 6. Audit improvement: common-height cells and factorial harmonic loss

The independent audit identified a sharper exponent in (1). It is valid without changing any of §§3--5. Replace the disjoint-component construction in §2 by the following symmetrically arranged cells. Put \(w_*=L/(100k^2)\). For each integer \(j\in[-k,k]\) use a disjoint log-height cell centered at \(L/k+jw_*\) of width \(w_*/2\). Every cell has good-prime harmonic mass at least \(c/k\), uniformly in \(j\), by the same actual Gaussian good-label supply over full dyads: log-height is comparable to \(L/k\), while cell width is comparable to \(L/k^2\).

Choose the ordered first \(k-1\) cell indices subject to \(\sum j_i=0\). There are at least
\[
              \frac{(2k+1)^{k-1}}{2k(k-1)+1}
\]
such choices. Indeed the convolution of \(k-1\) copies of the indicator of the integer interval \([-k,k]\) is symmetric and unimodal: any nonnegative symmetric unimodal sequence is a nonnegative sum of centered interval indicators, and the convolution of two such interval indicators is again symmetric unimodal by its intersection-count formula. Its central coefficient is at least the total coefficient mass divided by the size of its support. This proves the stated count.

For each sequence of cells choose a distinct good prime in each, excluding the earlier selected primes at every step. At most \(k\exp(-c'L/k)\) reciprocal mass is removed from any cell, negligible relative to \(1/k\). The sum of the first \(k-1\) chosen logarithms is \((k-1)L/k+O(L/(100k))\) by the zero index sum and the cell widths. Choose the last prime in the log interval required to make total log height lie in \([L-3L^\tau,L-2L^\tau]\), again excluding the selected primes. This last interval has length \(L^\tau\), has log-height comparable to \(L/k\), and has good harmonic mass \(\gg k L^{\tau-1}\) even after deleting all previous primes.

Each resulting ordered tuple has distinct primes, all of log-height \(\asymp L/k\), and its numeric product has at most \(k!\) representations, including its last-prime position. Thus, after forgetting order, the actual product family has harmonic mass
\[
 s_X\gg \frac{c^k}{k^2 k!}\,k L^{\tau-1}
      \ge L^{-(1-\tau+\gamma+o(1))}.
\]
Here the \(k!\) is the only leading \(\exp(k\log k)\) loss. The product size, least-prime size and pairwise distinctness are unchanged, so the indicator \(J(N)\) still takes only values zero and one, including on the entire model support. The identical single-marker-list argument (6) and complete residual deletion (7) apply. Therefore (1) improves to
\[
                 \boxed{X L^{-(\,2-\tau+\gamma+o(1)\,)}}.
\]
The deficit in (3) and the actual all-major-branch statement are identical. This is closer to the factorial restriction of §5, not a larger-than-moderate deficit or new terminal supply.
