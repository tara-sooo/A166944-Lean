# Relative ordered tagged visits on actual high prime paths

Paper supplement to R28's [strict accelerated defect](full-occupation-via-strict-accelerated-defect.md). The external rare-tag theorem of Round 21 is retained. We distinguish an explicit consecutive-arrival event, for which a relative formula holds, from arbitrary selected intermediate subsets and from arbitrary skipped transitions. No new terminal is supplied.

Let \(K(p,q)=v_q(D(p))\log q/\log D(p)\) on true nonterminal primes \(p>3\), with \(D(p)=p-2e(p)\), and zero at actual terminals. Use R28's near/far partition, with \(\alpha<1,\ r=1-\alpha>0\) fixed as in its strict-margin proof. Let \(P=G_NK_F\) be the real kernel to the next far arrival, after any number of true near steps. Let \(\rho(q)\) and \(\widehat\rho(q)\) denote the high-root limits of the ordinary visit probability and the far-arrival visit probability. Write \(w(q)=1/q\). No label on an actual route is independently resampled in any of the following estimates.

## 1. Two-sided relative control for rare tags at far arrivals

The upper from R28 says
\[
 \sum_{q\ge Y}(\widehat\rho(q)-w(q))_+\ll_J (\log Y)^{-J}
\]
for every fixed \(J>0\). We record the corresponding relative lower:
\[
 \boxed{\quad
 \sum_{q\ge Y}\left((1-C_J(\log q)^{-r})w(q)-\widehat\rho(q)\right)_+
                      \ll_J(\log Y)^{-J}.\quad}                \tag{1}
\]
For fixed J the constants are uniform in the actual labels. This estimate allows a near-relative comparison on inverse-log-rare tags, not just on an entire height box.

Proof: the lower-deficit argument of R26 has a stronger relative-plus-additive version. In a prime dyad \([Z,2Z)\), let T be any actual subset and \(m_T=\sum_{q\in T}\log q/q\). By the delayed positive subsolution in R23 extended to these marked visits, with the sharp starting scale of R25, for \(m_T\ge(\log Z)^{-B}\) one has
\[
 \rho(T)\ge(1-O_B((\log Z)^{-\beta}))w(T)
\]
for some fixed \(\beta>r\) as chosen in R28. Otherwise its possible total deficit from this lower bound is at most \(w(T)\le(\log Z)^{-B-1}\). Here a lineage visits at most one label in the dyad, so this is the first-hit reward of one actual set. Taking the subset where the discrepancy is negative gives, with arbitrary fixed J and B sufficiently large, a positive exceptional measure of mass \(O_J((\log Z)^{-J-1})\) for the lower domination by \((1-C_J(\log q)^{-\beta})w(q)\). Sum on upper dyads.

We also need a lower version of the far-column estimate of R28 §1. For q in \([Z,2Z)\) put \(u=\log Z\), and consider only true parents with
\[
 \log p\ge u+u^\alpha+C u^{2\alpha-1}+C .
\]
Every such parent lies strictly in the far range for every q in this dyad. The rare-tag theorem at exponent \(\alpha_1<\alpha\) is applicable when the q-tag is not already in the ordinary BV range. Integrate the log-prime-weighted dyad comparisons over actual dyad parameters X from this parent cutoff to infinity with \(dX/[X^2(\log X)^2]\). Each parent is counted for at most its full factor \(1/[p(\log p)^2](1+O(1/u))\), all extra terms are nonnegative, and the resulting main is \(m_T/(u+u^\alpha+O(u^{2\alpha-1}+1))\). Relative+additive errors have exactly the same bounds as in the upper-column proof. Discarding multiplicities is downward in this lower estimate. Consequently, for every actual subset T,
\[
 (wK_F)(T)\ge \sum_{q\in T}(1-d(q)-o(d(q)))w(q)-O_J(u^{-J}),
 \qquad d(q)=(\log q)^{-r}.
\]
Here the available relative saving is strictly greater than r, as in R28. Passing to the discrepancy subset and summing over q-dyads creates a positive additive error measure of arbitrary prescribed log-power tail size.

Finally \(\widehat\rho=\rho K_F\) exactly. Apply this positive descending kernel to the relative lower domination of \(\rho\); on a target label q all parents p have \(p>q\) and \((\log p)^{-\beta}\le(\log q)^{-\beta}\). The exceptional lower errors contract on the high tail, and the far-column lower gives (1). This proves that for any bounded nonnegative test supported on \(q\ge Y\) the far-arrival expectation is bracketed by its reference expectation with relative error \(O_J((\log Y)^{-r})\) plus independently adjustable additive error \(O_J((\log Y)^{-J})\).

## 2. Why arbitrary intermediate subsets cannot have a product lower

This is an obstruction on the **actual** prime genealogy. Fix \(0<c<1\), let \(Y=X^c\), and take \(T_2\) to be all primes in \([Y,2Y)\). Every visit to this dyad is a first exit below \(2Y\), because any actual nonterminal parent of such a label is bigger than \(2Y\). Round 21 implies that on ordinary true prime roots \(p\in[X,2X)\) the average probability of visiting \(T_2\) is \(O((\log Y)^{-b})=o(1)\).

If p has even one literal descendant q in \(T_2\), the probability of its actual path is at least
\[
 (1-O(1/(Y\log Y)))\,\frac{\log q}{\log p}\ge c-o(1).
\]
Indeed the log-probability factors telescope up to the indicated relative error over ancestors strictly greater than Y, as in Round 25. Thus the true primes of the high dyad with any such descendant have relative number \(o(1)\). Let \(T_1\) consist of the remaining actual high primes. This is a fixed, deterministic subset once X and the lower tag have been specified, before drawing a high root. It has \(w(T_1)\sim(\log 2)/\log X\) and \(\widehat\rho(T_1)\sim w(T_1)\) by (1); the lower tag also has its predicted occupation scale. Yet the probability of visiting \(T_1\) and subsequently \(T_2\) is exactly zero, by the definition of \(T_1\).

Therefore no uniform product lower for arbitrary intermediate subsets, even large ones, is possible. Simply prescribing the actual subsets before sampling the root does not remove this arithmetic dependence. We instead prove a relative formula for intermediate **congruence** tags, leaving the last subset arbitrary.

## 3. Relative chain transfer with prescribed congruence tags

Fix k at least 2 and fixed positive exponents
\[
 0<a_k<b_k<a_{k-1}<b_{k-1}<\cdots<a_1<b_1.
\]
For \(L=\log X\) let the actual prime boxes be \(I_i=[X^{a_i},X^{b_i})\). For \(i<k\), take as tag \(T_i\) the actual primes in \(I_i\) in one specified unit class \(r_i\bmod Q_i\), where \(Q_i=3\cdot2^{m_i}\), \(m_i\ge1\), \(Q_i\le L^{\gamma_i}\) for fixed \(\gamma_i\). The residue and modulus may vary with X. There is no arbitrary further restriction on these intermediate tags. The terminal tag of this sequence, \(T_k\), may be any actual prime subset of \(I_k\), with
\(m_k=\sum_{q\in T_k}\log q/q\).

In the infinite-height limiting actual path law, consider the event counted at a far arrival in \(T_1\) that the **next k-1 actual transitions** visit \(T_2,\ldots,T_k\), respectively. Its probability is
\[
 \widehat{\cal C}
 =\sum_{p_1\in T_1}\widehat\rho(p_1)
   \sum_{p_2\in T_2}\cdots\sum_{p_k\in T_k}
                      \prod_{i<k}K(p_i,p_{i+1}).
\]
All these transitions are far for large X, by separation of the fixed log-height boxes. The sum is indeed an event probability, not an overcount: a decreasing path can have at most one such consecutive tuple, since after going from \(I_1\) into \(I_2\) it cannot return to \(I_1\). For each fixed X all sets are finite and the actual far-arrival limits justify the formula.

For a sufficiently small fixed \(\delta>0\) determined by the parameters, uniformly in these actual tags,
\[
 \boxed{
 \widehat{\cal C}
 =
 m_k\,\frac{1/a_1-1/b_1}{\varphi(Q_1)L}
       \prod_{i=2}^{k-1}\frac{\log(b_i/a_i)}{\varphi(Q_i)}
       \big(1+O(L^{-\delta})\big)+O_J(L^{-J}).
 }                                                               \tag{2}
\]
The final additive inverse-log power can be specified independently, for each fixed J. In particular if \(m_k\ge L^{-B}\) for fixed B, this is a true relative asymptotic with a freely moving final tag. No count of possible labels is substituted for its actual harmonic mass.

**One-step estimate.** Let \(i<k\), and \(0\le f(q)\le1\) be any bounded continuation test supported on the next actual box \(I_{i+1}\). Put \(m_f=\sum_{q\in I_{i+1}}\log q/q\, f(q)\). For \(\sigma=0,1\), the actual progression estimate is
\[
 \begin{split}
 &\sum_{\substack{p\in I_i\\p\equiv r_i\ (Q_i)}}
       \frac{(\log p)^\sigma}{p}(Kf)(p)\\
 &\qquad
 =\frac{m_f}{\varphi(Q_i)}
       \int_{a_i L}^{b_i L}u^{\sigma-2}\,du\,
                    (1+O(L^{-\delta})) +O_J(L^{-J}).              \tag{3}
 \end{split}
\]
At every parent dyad in this range the actual possible child box lies in the relative rare-tag range \(p^d\le q\le p\exp(-(\log p)^\alpha)\) for some fixed \(d>0\), by the strict fixed exponent gap. The modulus condition is within R21's rare-tag theorem (3); \(D(p)\) is also a unit modulo \(Q_i\), since p and \(D(p)\) are units of six and the only modulus primes here are 2 and 3. Use the tag \(f(q)\log q/(b_{i+1}L)\le1\) and multiply back this bounded log weight. Thus the log-prime-weighted dyad main term is its scale times \(m_f/\varphi(Q_i)\), with relative and independent additive log savings uniformly in the entire test.

Integrate full parent dyads with weight \(dX'/(X'^2(\log X')^{2-\sigma})\). The lower estimate uses only \(X'\in[X^{a_i},X^{b_i}/2]\) and the upper uses \(X'\in[X^{a_i}/2,X^{b_i}]\). Positivity supplies these bounds: every desired p has its full interval \([p/2,p)\) in the enlarged integration range, and every smaller-range dyad lies entirely inside the box. The full kernel integral times \(\log p\) equals \((1+O(1/L))(\log p)^{\sigma-1}/p\), as required before multiplying by the true child log weight. Changing the denominator \(\log D(p)\) to \(\log p\) costs \(O(1/(p\log p))\) relatively. The log-height endpoint changes by only \(O(1)\), so its integral error is \(O(1/L)\) relative to the main over this fixed-width logarithmic box. This proves (3) without assuming partial dyads of the external rare theorem.

For higher child powers with \(q^j\mid D(p)\), \(j\ge2\), use raw integer harmonic progression bounds. There are \(O_{a_i,b_i,a_{i+1}}(1)\) possible exponents j, and
\(\sum_{p\in I_i,\ q^j\mid D(p)}1/p\ll L/q^j+X^{-a_i}\) even without primality. Summing over \(q\ge X^{a_{i+1}}\) up to \(X^{b_{i+1}}\) and paying any fixed log weights gives a power of X saving, since \(b_{i+1}<a_i\). This justifies the multiplicity correction to (3). Terminal parents cannot have a child in the smaller box.

To finish (2), first replace \(\widehat\rho\) in the high parent band by w via (1) and the R28 positive domination; the future actual chain reward is a bounded nonnegative test, so the relative error is \(O(L^{-r})\) and the additive arbitrary. Then iterate (3), with \(\sigma=0\) for the first parent and \(\sigma=1\) for every later intermediate parent. The next weight is exactly \(\log q/q\), needed for the next step. Every continuation test is the actual probability of the remaining consecutive chain with its later tags; it is deterministically bounded by one and no independence between true descendants is hypothesized. The integral is \((1/a_1-1/b_1)/L\) for the first step and \(\log(b_i/a_i)\) for the later ones. As k is fixed, the additive errors can be made any prescribed log power smaller than the main: \(Q_i\le L^{\gamma_i}\) and the actual \(m_k\) bound guarantee an inverse-log main when it is asserted relatively.

## 4. The same formula for consecutive far arrivals, allowing arbitrary near runs

Suppose additionally that every intermediate \(\gamma_i<r\). Then (2) holds also when the event is defined using the next successive **far arrivals**, i.e. use the actual kernel P in place of K in every displayed chain step. Each block may have any number of actual near steps before its final far edge. This is an actual multi-step ordered visit statement and pays the near-run convolution, not merely a one-step comparison. It does not allow skipping an arbitrary number of intervening far arrivals.

Indeed the strict-margin proof of R28 bounds the incoming **extra** kernel \(P-K_F=\sum_{j\ge1}K_N^jK_F\) on the reference w by
\[
 (w(P-K_F))(q)\le C d(q)w(q)+e_J(q),\qquad
          \sum_{q\ge Y}e_J(q)\ll_J(\log Y)^{-J}.                  \tag{4}
\]
To verify this use that proof's all-primary short words, pointwise mixed-ultra words and arbitrary-power long-prefix remainder, but omit the base far term. The first primary term has leading coefficient at most \(1/(1+r)\) times \(d(q)w(q)\), the higher primary terms are \(O(d(q)^2w(q))\), and the mixed terms are \(o(d(q)w(q))\). Thus (4) is an actual incoming column domination, not an inference from the small total mass of near-run source paths.

For child q in a separated lower box, a direct genuine K edge from the chosen parent box is necessarily far. The nonnegative extra in (3) after replacement of K by P, for \(\sigma=0\), is therefore bounded above by \(\sum_q(w(P-K_F))(q) f(q)\), dropping the parent band and progression. By (4) this is
\[
 \ll L^{-1-r}m_f+O_J(L^{-J}).
\]
For \(\sigma=1\) the parent has \(\log p\le b_iL\); the same upper with this extra factor is
\(O(L^{-r}m_f)+O_J(L^{-J})\), after choosing the additive saving larger. These upper errors are relative \(O(\varphi(Q_i)L^{-r})=O(L^{\gamma_i-r})\) compared to the respective first and later main terms of (3). There is no dependence on the size of \(m_f\) in that relative factor. Thus for \(\gamma_i<r\) the errors tend to zero with a fixed power saving, and exactly the same scalar iteration proves (2) for the accelerated event. The same unnormalized formula holds with adjusted fixed \(\delta>0\).

## 5. Which rare signals are and are not obtained

Equations (2)--(4) yield genuine positive ordered visit laws on one physical lineage. They can impose several prescribed actual congruence tags at progressively lower polynomial heights and then one arbitrary inverse-log-mass set of actual primes. In particular the last set can consist of genuinely existing high twin endpoints, in which case the event is a marked actual absorption. The formula's last factor is its actual harmonic mass \(m_k\), not a predicted twin density. If no such endpoints exist, the actual event is empty. A single isolated polynomial-height label has harmonic mass smaller than every fixed inverse-log power, so the displayed additive error is not a relative estimate for that atom.

The formula does not yield an upper of the same main term for the event of any ordered visits with arbitrarily skipped far arrivals. It does give a lower for that larger event by retaining the explicitly consecutive chain. Nor can an unrestricted intermediate tag replace the congruence tags, by §2. These restrictions expose the remaining distributional inputs rather than assuming away the correlations required at the goal. No direct twin edge was newly realized: the supplied transitions between separated boxes here are descending far transitions, and the true terminal at the end, if marked, must already exist. A new independent positive high-terminal source remains necessary for twin infinitude.
