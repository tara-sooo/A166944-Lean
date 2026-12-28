# Relative ordered tag counts with arbitrary skipped far arrivals

Supplement to [ordered relative prime tags](ordered-relative-prime-tags.md) and the R28 strict accelerated domination. This removes the consecutive-arrival requirement for the **expected number of ordered marked tuples of far arrivals**. Intermediate tags remain actual prime progression classes; the final tag may be an arbitrary actual subset. No independent supply of a new terminal is assumed.

Use the genuine stopped prime kernel K, the R28 near threshold \(\alpha=1-r\) with fixed \(r>0\), and its kernel P for the next genuine far arrival after any number of genuine near steps. Write \(\widehat\rho\) for the actual limiting far-arrival occupation, \(w(q)=1/q\), and \(v(q)=\log q/q\), always on true primes. All count formulas below refer to actual trajectories with given root, followed by the high-root ensemble limit.

Fix \(k\ge2\) and exponents
\[
 0<a_k<b_k<a_{k-1}<b_{k-1}<\cdots<a_1<b_1,\qquad L=\log X.
\]
Let the true prime boxes be \(I_i=[X^{a_i},X^{b_i})\). For \(i<k\) choose the actual tag \(T_i=I_i\cap\{p\text{ prime}:p\equiv r_i\bmod Q_i\}\), with \(Q_i=3\cdot2^{m_i}\), \(m_i\ge1\), a unit residue class, and \(Q_i\le L^{\gamma_i}\), where \(\max_{i<k}\gamma_i<r\). The residues and moduli may vary with X. The last \(T_k\) may be any actual prime subset of its box.

Let \({\cal N}\) be the limiting expected number of ordered tuples of far arrivals \(p_1,\ldots,p_k\) with \(p_i\in T_i\), in that order. They need not be consecutive far arrivals. Multiple tuples from one actual lineage are counted with multiplicity of their different chosen occurrence indices. Then
\[
 \boxed{\quad
 {\cal N}=(1+O(L^{-\epsilon}))
                 \prod_{i=1}^k w(T_i)+O_J(L^{-J})\qquad }         \tag{1}
\]
for some fixed \(\epsilon>0\) and every prescribed fixed additive power J, uniformly over the stated tags. In particular it is a near-relative asymptotic when \(w(T_k)\ge L^{-B}\) for fixed B. For \(i<k\), \(w(T_i)\sim\log(b_i/a_i)/\varphi(Q_i)\), so the main is an explicit product except for the actual last tag's harmonic mass.

## 1. Reference cell measures and true one-step comparison

Choose \(\theta\) with \(\alpha+\max\gamma_i<\theta<1\), and put \(\Delta=L^\theta\). Subdivide the log-height interval \([a_k L,b_1 L)\) into cells \(C_j\) with widths \(\Delta_j\asymp\Delta\) and left log endpoints \(u_j\), in increasing order. Include every boundary of every \(I_i\) among the endpoints. This is possible with widths between fixed multiples of \(\Delta\), since all gaps of the fixed exponent endpoints have length comparable to L. Use half-open cells throughout. The number of cells is \(O(L^{1-\theta})\). Distinct prescribed tag boxes are separated by many cells.

Define
\[
 V_j=\sum_{q\in C_j}v(q),\quad
 V_j^{a}=\sum_{q\in C_j\cap a}v(q),\quad
 \mu_j=v|_{C_j}/V_j,\quad \mu_j^a=v|_{C_j\cap a}/V_j^a .
\]
Here \(a\) is either unrestricted (then \(V_j^a=V_j\)) or the unit progression class of a prescribed intermediate tag. The cells consist of actual primes, not log-real positions. The prime number theorem and the fixed-log-power-modulus Siegel--Walfisz theorem give \(V_j=\Delta_j(1+O_J(L^{-J}))\) and \(V_j^a=(\Delta_j/\varphi(Q))(1+O_J(L^{-J}))\) for any fixed J. These estimates follow by partial summation of the counting theorem at the exponentially high endpoints of the cells; the modulus exponent and number of cells are fixed-power in L.

Consider actual P starting from \(\mu_i^a\). Uniformly on all target subsets, its restriction to the whole height range above has the upper measure comparison
\[
 \mu_i^a P\ \le\
 (1+\epsilon_L)\sum_{j\le i}\frac{V_j}{u_i}\mu_j+e_i^+ ,         \tag{2}
\]
where \(e_i^+\) is nonnegative with mass \(O_J(L^{-J})\). It also has the lower comparison
\[
 \mu_i^a P\ \ge\
 (1-\epsilon_L)\sum_{j\le i-2}\frac{V_j}{u_i}\mu_j-e_i^- ,       \tag{3}
\]
with the same kind of nonnegative additive error. Here \(\epsilon_L=O(L^{-\epsilon})\) for a sufficiently small fixed positive \(\epsilon\), uniformly over parents, classes, and cells. In (3) no lower assertion is made for the same or immediately adjoining cell. The inequalities are on measures restricted to the specified height range, and actual P remains substochastic, not a reference cell kernel.

To verify them, first use the true far step \(K_F\). For the upper, on any parent dyad parameter \(X'\) inside the integration envelope of cell i, retain in the desired child test only the primes allowed by the R21 rare-tag range. Every actual far child of any \(X'<p\le2X'\) belongs to this range for large L: its log drop is at least \((\log p)^\alpha\), whereas we use a fixed smaller rare-transfer exponent \(\alpha_1<\alpha\). The lower polynomial-size bound also holds uniformly since every target log height is at least \(a_k L\). In the upper one can harmlessly enlarge this retained test to include all its tags (its main mass is at most the original test's mass). Apply the nonnegative root-class rare-tag comparison to the real parent dyad with this retained test. For the lower in (3), the gap of at least one entire intervening cell of width comparable to \(\Delta\) ensures that every selected child incidence is far and in the same rare-tag range. Thus there is no discarded part of the selected test. All tags in the comparison are bounded by one after dividing their log weights by \(b_1L\); the error statements are uniform even for a changing test at each dyad. The ignored higher multiplicities are power-small, by the same reciprocal prime-power progression estimates in the preceding ordered-tag note, since even the smallest q in the considered interval is a fixed-power-size prime.

Integrate over parent dyads with weight \(dX'/[X'^2\log X']\) (the parent measure here is \(v=\log p/p\)); use interior dyads for the lower and the enlarged interval for the upper, exactly as in the preceding note §3. The main unnormalized parent-cell multiplier from \(v|_{C_i\cap a}\) into a q-test of v-mass m is
\[
 \frac{m}{\varphi(Q)}\int_{u_i}^{u_i+\Delta_i}\frac{du}{u}
\]
for a class \(a\), with the factor \(\varphi(Q)^{-1}\) omitted when unrestricted. The endpoint relative error is \(O(1/\Delta_i)\). Dividing by \(V_i^a\) and using \((\int du/u)/\Delta_i=(1+O(\Delta/L))/u_i\) proves (2),(3) for far edges with relative power-log errors. The additive error can be prescribed arbitrarily small even after the cell normalization. No short dyadic endpoint version of the rare-tag theorem has been assumed.

For the additional near runs before the next far arrival, use the R28 actual incoming domination, recorded in the preceding note (4):
\[
 (w(P-K_F))(q)\le C(\log q)^{-r}w(q)+e(q),
 \qquad \sum_{q\ge X^{a_k}} e(q)\ll_J L^{-J}.
\]
The parent log weight is at most \(b_1L\). Hence their additional unnormalized positive output to a child test of v-mass m is at most \(C L^{-r}m+O_J(L^{-J})\). Relative to the far main from a parent cell and possible class this costs \(O(L^{\alpha+\max\gamma_i-\theta})=o(1)\), since that main coefficient is of order \(\Delta_i/(L\varphi(Q))\). There is no relative loss depending on how small m is, only the arbitrary additive error. The actual extra transitions are nonnegative, so the lower is unchanged.

Taking the positive or negative discrepancy subset over the relevant target labels converts these scalar, uniform subset bounds into (2),(3). If desired one can do so cell by cell and sum \(O(L^{1-\theta})\) errors, choosing the input additive saving larger. Either argument yields the stated arbitrary \(L^{-J}\) bound. In particular this handles even a test of the actual endpoint sets after all future transitions; it does not evaluate only pointwise arithmetic characters.

## 2. Reference kernels and summing paths despite rare tags

Let
\[
 \ell_i=V_i/u_i,\quad
 P^+(i,j)=\begin{cases}V_j/u_i,&j\le i,\\0,&j>i,\end{cases}
 \quad
 P^-(i,j)=\begin{cases}V_j/u_i,&j\le i-2,\\0,&j\ge i-1.\end{cases}
\]
The output label from reference cell j is sampled according to \(\mu_j\). If a selected tag in that cell requires a progression class, restriction of \(\mu_j\) gives its exact fraction \(V_j^a/V_j\) times \(\mu_j^a\). The final arbitrary subset simply multiplies the last measure by its actual mass in \(\mu_j\). These are comparison laws, not the rule for actual near or far choices. In particular the upper reference is permitted to stay within the same cell, treating even labels above the original individual parent in that cell as overcounting. This handles all true within-cell transitions in the upper. The lower forbids them and the immediately adjacent descending cell; we account for that loss in the reference Green sum below.

Both reference matrices have row sums at most a fixed \(\chi<1\) for sufficiently large L:
\[
 \sum_j P^+(i,j)
  = \frac{\sum_{j\le i}V_j}{u_i}
  \le 1-\frac{a_k}{b_1}+O(\Delta/L)<\chi .
\]
Only the reference kernel has this fixed contraction. Actual P at a particular prime need have no such pointwise contraction on the height interval, and positive error measures propagated by P are bounded only using its ordinary substochastic L1 contraction.

Start the counting from the actual far-arrival measure \(\widehat\rho|_{T_1}\). It can be compared in both directions to the reference mixture of class measures in the first tag cells with masses \(V_i^{a}/u_i\): the R29 relative far-arrival dominance (1) of the preceding note and the R28 arbitrary upper, plus the uniform \(w(q)=v(q)/u_i(1+O(\Delta/L))\) within a cell, give relative \(1+O(L^{-\epsilon})\) and additive arbitrary log-small measure errors. Its total reference mass is \(O(1)\).

For a fixed length n and a fixed increasing pattern of the \(k-1\) later chosen occurrence indices ending at step n, restrict the actual path at just those indices to the appropriate tagged subsets. All intervening labels are unrestricted within the total height interval. This computes the corresponding expected count contribution, not the probability of being the first such occurrence. Every actual ordered tuple is accounted for once by its chosen indices. Applying (2),(3) at every step gives upper and lower reference propagation with factors \((1\pm\epsilon_L)^n\), respectively, and positive additive comparisons. To see the error accounting, maintain an actual measure bounded above by the positive reference mixture plus a positive error measure. Applying P contracts that error in L1 by at most one; (2) supplies new errors whose masses are bounded by the sum of the reference component masses times \(O_J(L^{-J})\). The reference component mass contracts by at most \((1+\epsilon_L)\chi<1\), and tag restrictions can only decrease it. The lower comparison is obtained identically with subtractive errors. Even the crude sum \(O(n L^{-J})\), after choosing J large, suffices. Each transition from a reference tagged component uses exactly its normalized class measure \(\mu_i^a\). The actual conditional child is never replaced by this distribution; these are measure domination inequalities, propagated by positivity. At the last arbitrary tag there is simply a restriction, so no comparison conditional on an arbitrary selected subset at a later parent is needed.

We may restrict length to \(N_0=C_J\log L\) with an error \(O_J(L^{-J})\) in expected tuple count. Indeed discard restrictions and propagate the upper untagged comparison for \(N_0\) steps. The surviving actual mass in the height range is at most \(O(((1+\epsilon_L)\chi)^{N_0})+O_J(L^{-J})\), with the initial additive mass included. It suffices to bound the probability of surviving this many steps because the deterministic maximum of the actual number of far steps inside the range is \(O(L^r)\): between consecutive in-range far arrivals there is a real far drop at least \((a_kL)^\alpha\) in log height. Thus the number of all remaining k-tuples on any such path is at most \(O(L^{rk})\). Choose \(N_0\) and the additive input power correspondingly larger. The **reference** long-path count tail has the same arbitrary log saving by the geometric row contraction and the at most polynomial in n number of chosen index patterns. This argument intentionally avoids deducing an unbounded expectation from a bare TV approximation.

For \(n\le N_0\), \((1\pm\epsilon_L)^n=1+O(L^{-\epsilon'} )\) for a fixed smaller positive \(\epsilon'\), and the total number of index patterns summed over n is only polylogarithmic for fixed k. All additive errors above can therefore be paid by their independently chosen input log power. Thus the actual expected count is sandwiched, with these relative and additive errors, between the two reference expected tuple counts using \(P^-\) and \(P^+\). There is no factor exponential in the number of cells: at each step the reference mixture is propagated as a positive measure of controlled total mass. Even summing cell-specific additive errors costs only a fixed power of L.

## 3. The two reference Green sums give the same relative main term

Let \(G^\pm_{ij}=\sum_{n\ge1}(P^\pm)^n(i,j)\), for \(i>j\). In the upper comparison all repeated visits in a chosen cell are geometric, and the intervening visited cells form a strictly descending subset. Their exact sum is
\[
 G^+_{ij}
   =\frac{V_j}{u_i}\frac{1}{(1-\ell_i)(1-\ell_j)}
         \prod_{j<m<i}(1-\ell_m)^{-1}.                          \tag{4}
\]
For instance a chosen intermediate cell contributes \(\ell_m/(1-\ell_m)\) before the sum over possible inclusion, and the endpoints contribute the two displayed repetition factors. This includes same-cell loops in the actual upper comparison.

For the strictly descending reference allowing every \(j<i\), but no same-cell visit, the Green sum is
\[
 G^0_{ij}=\frac{V_j}{u_i}\prod_{j<m<i}(1+\ell_m).
\]
The lower \(P^-\) removes those subsets of intermediate cells producing an adjacent pair of successive visited cells, including adjoining an endpoint. Normalize the subset weights in \(G^0_{ij}\); the inclusions of intermediate m are independent Bernoulli with parameters \(\ell_m/(1+\ell_m)\le C\Delta/L\). If \(i-j\ge2\), the removal probability is at most the two possible adjoining endpoint probabilities plus
\(\sum_m O((\Delta/L)^2)=O(\Delta/L)\). This argument also covers the case \(i-j=2\), when the direct jump is allowed and only the middle-cell insertion is forbidden. Hence
\[
 G^-_{ij}=(1-O(\Delta/L))G^0_{ij}\qquad(i-j\ge2).
\]
Finally
\(\sum_{j<m<i}\ell_m=\log(u_i/u_j)+O(\Delta/L)\) by the Riemann sums and the uniform estimates for V, and \(\sum_m\ell_m^2=O(\Delta/L)\). Therefore both reference kernels have
\[
 G^\pm_{ij}=(1+O(\Delta/L))\,V_j/u_j\qquad(i-j\ge2).              \tag{5}
\]
All consecutive prescribed tag boxes have this separation for large L, irrespective of which cells contain the final arbitrary tag mass.

The first reference chosen tag cell i has mass \(V_i^{a}/u_i\). In the next selected cell j the Green sum (5) is multiplied by its actual reference label fraction \(V_j^{a'}/V_j\) for an intermediate tag, or by \(\sum_{q\in T_k\cap C_j}v(q)/V_j\) for the arbitrary final tag. The result is its corresponding tag-cell mass divided by \(u_j\), with relative \(1+O(\Delta/L)\), uniformly over the preceding selected cell. The reference reset law at a tagged cell is the appropriate class distribution; no further step is needed from the arbitrary final tag. By positivity, summing over all the separated tag cells gives
\[
 \text{reference expected tuple count}
    =(1+O_k(\Delta/L))\prod_{i=1}^k
        \left(\sum_{C_j\subset I_i}\frac{\sum_{q\in T_i\cap C_j}v(q)}{u_j}\right)
    =(1+O_k(\Delta/L))\prod_{i=1}^k w(T_i).
\]
Combining with §2 proves (1), with a possibly smaller fixed power saving.

## 4. Optional event version for asymptotically rare tags

The formula so far concerns expected tuple count. It is also a probability asymptotic for the ordered-visit event if each marked progression tag is rare (\(w(T_i)\to0\)) and either the final arbitrary tag consists of actual terminals, or the final tag itself is a rare progression class. Assume again that the final actual harmonic mass exceeds some fixed inverse-log power.

Indeed for a path with tuple count C, \(0\le \mathbb E C-\Pr(C\ge1)\le\mathbb E[C(C-1)]/2\). Two distinct tuples yield a merged ordered pattern with each tag box used at one or two different occurrence indices and at least one box used twice. There are only finitely many such patterns for fixed k, allowing bounded multiplicities for how their two original tuples can be recovered. The same upper comparison of §2 applies to each such pattern: for repeated visits within a cell the strictly-positive-step upper Green sum is \(G^+_{ii}=\ell_i/(1-\ell_i)\ll V_i/u_i\), and for adjacent distinct cells the upper of (4) still gives \(G^+_{ij}\ll V_j/u_j\). The progression restriction can therefore be applied at each chosen occurrence with its same normalized reference class measure. If the last tag is an arbitrary terminal set, it cannot be used twice on a genuine path, so it is still only the last restriction, not an uncontrolled intermediate subset. The upper calculation gives
\[
 \mathbb E[C(C-1)]
  \ll_k \Big(\prod_i w(T_i)\Big)
              \sum_{i\ {\rm possibly\ repeated}} w(T_i)
       +O_J(L^{-J}).
\]
All possibly repeated tags are among the assumed rare progression tags. The relative error therefore tends to zero, proving the asserted event version. For unrestricted or nonrare tags we retain the expected-count interpretation of (1); counting tuples is not equivalent to counting the probability of at least one tuple.

This extends the earlier actual ordered consecutive visit law to arbitrary skipped far arrivals. It does not permit arbitrary intermediate arithmetic subsets, as the explicit nonhitting-set example of the preceding note shows. Near arrivals are not included as selected visits in this theorem, nor has a new terminal been created by the comparison. If the final tag consists of unknown high terminal endpoints, its harmonic mass remains exactly the missing independent supply. Under finite twins such a sufficiently high terminal tag is empty, consistently giving zero rather than any positive main.

## 5. A direct limited transfer from far counts to all actual visits

The full-occupation result of Round 28 also gives expected near-arrival count \(O(L^{-r})\) on any of these fixed broad height boxes (and the finite union of them). Use additionally the full fixed-moment bounds of that round for the total original count \(N_{\rm all}\) on the encompassing broad box. The difference between the original ordered tuple count and its far-arrival restriction is nonnegative and at most
\[
 N_{\rm all}^{k}\mathbf 1_{N_{\rm near}>0},
\]
where \(N_{\rm near}\) counts actual near arrivals in that box. Markov and Hölder give its limiting expected value
\(O_{k,s}(L^{-r(1-1/s)})\) for any fixed \(s>1\). Thus if the product \(\prod_i w(T_i)\) has inverse-log exponent strictly less than r, the relative formula (1) transfers to the ordered count of **all actual visits**, by choosing s large enough. This also transfers the rare-event corollary where applicable.

This simple argument is not a relative estimate for typical terminal-scale tags: on an ordinary terminal dyad the natural harmonic mass is of order \(L^{-2}\), and on a polynomial-height box it is of order \(L^{-1}\), both smaller than this small-r error scale. Controlling the marked near-run convolution itself on rarer targets rather than discarding its total mass is a further distinct possible refinement.
