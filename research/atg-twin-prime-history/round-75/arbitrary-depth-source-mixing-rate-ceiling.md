# R75: a rate ceiling for arbitrary-depth actual low-source mixtures

R64 gave a one-step convex rate budget for a rare source followed by a normal residual. R68 supplied an adaptive fixed-linear source whose leading power cost is its deficit divided by the compensated slope, with a positive subleading iterlog excess. R72--74 permit genuine relative prime attachment and near-full mixed selectors, but the newly attached generic residual has a square-root absolute charge bound on a positive relative part of the preceding cohort. We ask whether mixing many independent actual low-root sources, possibly with growing depth and very unequal sizes, can improve the leading rate by recursion alone.

We prove a counting ceiling for a precise class of **actual recursively selected prime-tree certificates**, including arbitrary-depth mixtures, repeated labels, terminal-power adaptations, heterogeneous supplied leaves, and normal residuals. It is a counting upper on those physically specified realizations, not a statement about all prime genealogies. It shows that a fixed finite set of known-terminal pin sources and inexpensive but sublinear source families cannot improve the leading fixed-linear rate through this architecture. Independently better leaf sources, or nonnormal large negative residual charges, or entirely differently controlled full mass remain outside the result.

## 1. Actual selected certificates and their deficit

Fix the compensated \(G=W-a_0(\log-B_{Y_0})\) used in R67--74, with \(W,B_{Y_0}\ge0\), so
\[
                 G(n)\ge-a_0\log n,\qquad |G(q)|\ll\log q
\]
on six-units. It obeys the actual bounded terminal and local shift discrepancy respected in those rounds. In particular at a genuine nonterminal prime \(p\), its true eligible \(D(p)=p-2e(p)\) is composite and \(G(p)=G(D(p))+O(1)\). Known below-cutoff terminal labels satisfy \(G(t)=-a_0\log t\).

Let \(L=\log X,\ H=\log L\). Choose a growing minimum controlled label height \(u=u(X)\), for example \(u=H^2\), with \(H=o(u)\), and a fixed \(0<\theta<1\). The objects counted below are true primes \(p\in(X,2X]\) possessing the following **one actual selected-tree witness**.

* The tree root is \(p\), and every tree vertex is a literal occurrence of an actual prime label \(q_v\) with \(\log q_v=v_v\ge u\). Separate occurrences of the same label are allowed.
* At an internal mixed node \(v\), and also at a stopped mixed node which has no selected children, \(q_v\) is nonterminal and
\[
          D(q_v)=A_v \left(\prod_{i\text{ selected child of }v}q_i\right) a_v .
                                                                    \tag{1}
\]
  This is an actual integer factorization, with multiplicities respected. The pin \(A_v\) is a product of powers of a fixed finite palette of supplied six-unit primes (it can be 1), such as the known below-cutoff terminal labels. The remaining integer \(a_v\) is the actual cofactor after these literal selected and pinned factors are removed. No independence of different children is assumed.
* At every mixed node the selected recursive child mass satisfies
\[
                        \sum_i v_i\le\theta v_v .
                                                                    \tag{2}
\]
  The pin \(A_v\) is not counted in that selected recursive mass: it will be charged separately. The subsequent normal residual cost is constrained by
\[
                            G(a_v)\ge -T\sqrt{v_v},             \tag{3}
\]
  where \(T=T(X)\) is fixed or satisfies \(T=o(\sqrt u)\). An ordinary upper on total literal absolute charge as in R74 is sufficient for (3). It is not asserted that one can impose this condition simultaneously on every branch of an unrestricted growing-depth actual tree; the upper here concerns certificates for which it is imposed and met.
* The other possible stopping nodes are independently supplied prime source leaves, with actual source-family membership at their label \(q_v\), or cheap sublinear leaves, defined below. A true terminal may be treated as a cheap leaf by its bounded compensated value. Source leaves are **not** expanded recursively within this witness. Their actual histories and any membership predicates are taken as given.

We permit arbitrarily unbalanced sizes in (1), an arbitrary number of selected child occurrences, zero selected children, arbitrary depth depending on \(X\), and different supplied source types at different leaves. The tree is selected within the genuine factor genealogy but does not replace any of its labels by hypothetical primes. The selected child mass restriction (2) concerns only the child branches being recursively controlled, not all ordinary prime factors. For instance, a normal rough-complement portion of an R73--74 mixed source may be part of the cofactor \(a_v\) rather than a recursively controlled leaf.

There is a fixed finite list of independently supplied source types \(r\). For each large dyad \([Y,2Y)\) of log-height \(V=\log Y\), let \(\mathcal B_r(V)\) be its genuine supplied root family, and assume upper data
\[
 \#\mathcal B_r(V)\le
             Y\exp\{-I_r V+o(V)\},
             \qquad G(q)\ge -\delta_r\log q
                              \quad(q\in\mathcal B_r(V)),       \tag{4}
\]
where \(I_r\ge0,\delta_r>0\) are fixed. The asymptotic rate error is uniform for the fixed list as \(V\to\infty\). This is the **upper on the actually supplied family**, as in R68's known-terminal-power adaptive family; it is not required to be an upper on every prime having this deficit. Exact inequality for the cost in (4) can also be weakened by a uniform \(o(\log q)\); it will not affect the result. Cheap leaves can be any actual prime label with \(G(q)\ge-\eta_u\log q\) where \(\eta_u\to0\). For example fixed finitely many R67 iterlog source stages at heights at least \(u\) have this property uniformly. Cheap leaves require no rarity bound and can simply be counted by all ordinary integers in the dyad. We do not assume that an arbitrarily growing number of iterlog stages retains this uniform sublinear property.

The elementary tree-mass identity from (2) gives
\[
          \sum_{v\text{ in selected tree}}v_v
                          \le\frac{L+O(1)}{1-\theta},\qquad
          N_{\rm vert}\le\frac{L+O(1)}{(1-\theta)u}.           \tag{5}
\]
The first inequality follows by summing mass by depth, since each next layer has at most \(\theta\) times the preceding mass. In addition the sum of the log-heights of **all stopping leaves** is at most \(L+O(1)\) (apply the local mass decrease to each finite subtree and propagate a leaf-mass bound). Both inequalities hold even for arbitrarily repeated labels or growing depth.

On mixed nodes use the actual shift identity and complete additivity of (1). The pin \(A_v\) cannot contribute negative charge larger than \(a_0\log A_v\); for known low terminals this is an equality. Summing the identities through the tree, and using (3)--(5), gives
\[
 \begin{split}
    G(p)&\ge -a_0\sum_{\rm mixed\ v}\log A_v
                       -\sum_{\rm supplied\ leaves\ v}\delta_{r_v}v_v
                       -T\sum_{\rm mixed\ v}\sqrt{v_v}
                       -O(N_{\rm vert})-\eta_u(L+O(1))\\
        &\ge -a_0\sum_{\rm mixed\ v}\log A_v
                       -\sum_{\rm supplied\ leaves\ v}\delta_{r_v}v_v
                       -o(L).
 \end{split}                                                   \tag{6}
\]
Indeed \(\sqrt{v_v}\le v_v/\sqrt u\), and \(T/\sqrt u=o(1)\) with fixed \(\theta\). Thus every such actual root with fixed proportional negative deficit \(G(p)\le-\delta L\), \(\delta>0\), necessarily has weighted source budget
\[
       a_0\sum_{\rm mixed\ v}\log A_v
                   +\sum_{\rm supplied\ leaves\ v}\delta_{r_v}v_v
                            \ge \delta L-o(L).                 \tag{7}
\]
There is no summation of the same deficit again at every generation: the additive shift discrepancies telescope, and the independent leaf costs and explicit pins are each paid once. R74's absolute residual estimate is especially useful for interpreting (3): one cannot evade it by selecting just negative factors from an otherwise normally bounded residual, since their combined negative charge is bounded by that residual's positive absolute factor charge. A relative rare strong-deficit event outside that good population is a different input.

## 2. A counting upper uniform in depth and shape

For a fixed ordered tree shape with \(N\) vertices, specify a ratio-two dyadic interval \([Y_v,2Y_v)\) for each actual prime label \(q_v\) (the root interval is specified by \(X\)), a pin \(A_v\) at every mixed vertex, and the stopping type of every leaf. At an independently supplied leaf choose its type \(r\) from the fixed list. All local size or cost restrictions beyond that specification can be dropped for a positive upper. In particular we will not need any relative AP **lower**, or any prime distribution estimate at an above-half pin.

For each subtree of such a prescription, let \(M_v\) denote the number of distinct actual prime labels in its root dyad which admit its prescribed realization. The following bound follows by ordinary divisibility induction:
\[
 M_v\le C^{N_v}Y_v
       \exp\left\{
             -\sum_{\substack{w\ {\rm mixed}\\ w\text{ in subtree}}}
                                                        \log A_w
             -\sum_{\substack{w\ {\rm supplied\ leaf}\\ w\text{ in subtree}}}
                                               (I_{r_w}-\varepsilon_u)
                                                          \log Y_w
           \right\}.                                            \tag{8}
\]
Here \(N_v\) is the number of vertices in the subtree, \(C\) an absolute fixed counting constant, and \(\varepsilon_u\to0\) absorbs the uniform upper rate error of (4) on all dyads of height at least \(u-O(1)\). Cheap leaves use the trivial \(O(Y_v)\) count. The supplied leaves use exactly (4).

To verify the mixed-node induction, choose any ordered tuple of actual prime labels \(q_i\) in the respective allowed child sets with their specified subtrees. Their product with \(A_v\) is \(D_v=A_v\prod_i q_i\). The genuine parent condition (1) requires \(q_v\equiv2e(q_v)\bmod D_v\), one of at most two ordinary residue classes. If \(D_v>2Y_v+2\) there is no contribution; otherwise the number of possible integer parents in the dyad is
\[
                       O(Y_v/D_v).
\]
The possible rounding \(+1\) is absorbed because a contributing modulus is at most \(2Y_v+2\). This count can be used as an upper even if all such ordinary integers fail primality, or all fail the residual conditions. Now sum over the chosen ordered tuples, allowing independently all child sets rather than imposing their actual correlations:
\[
              M_v\le \frac{C Y_v}{A_v}
                                \prod_i\sum_{q_i\ {\rm in\,set}}\frac1{q_i}
                    \le \frac{C Y_v}{A_v}\prod_i (M_i/Y_i).
\]
Insertion of the child bounds gives (8), including a stopped mixed vertex with no selected children. This argument also covers repeated child labels. Even if two children coincide, or their actual descendants share another label, the independent enlargement in this upper does not reduce the count, and the parent congruence still pays the literal product with its repeated powers. Reusing a fixed inexpensive subtree at several occurrences cannot evade the reciprocal product budget of (8).

The dyadic replacement \(\log Y_v\) for \(v_v=\log q_v\) in (8) changes the fixed source-rate and deficit height sums by \(O(N)\). The uniform \(\varepsilon_u\) losses over source leaves cost only \(o(L)\), since their total log-height is at most \(L+O(1)\) by (5). Thus for a complete prescription supporting a root of deficit at least \(\delta L\), put
\[
               \varkappa=\min\left(\frac1{a_0},
                             \min_r \frac{I_r}{\delta_r}\right)
\]
(with the minimum over absent source types ignored). Equations (7)--(8) give its root count at most
\[
                          C^N X^{1-\varkappa\delta+o(1)}.       \tag{9}
\]
Indeed \(\sum\log A_v+\sum I_{r_v}v_v\) is at least \(\varkappa\) times the required source deficit budget in (7), and every approximation costs \(o(L)\).

It remains essential to count **all** possible prescriptions, not just a fixed finite tree. By (5), \(N=O_\theta(L/u)\). The number of ordered rooted shapes with \(N\) vertices is at most \(4^N\) (e.g. encode its edge traversal by a sequence of two parenthesis types). There are \(O(L)\) potential dyadic intervals per vertex. A pin from a fixed palette of \(r_0\) primes, of size at most \(2X+2\), has at most \(O_{r_0}((1+L)^{r_0})\) exponent choices. There are a bounded number of stopping types. Thus the total count of prescriptions of every allowed size is
\[
                       \exp\{O_\theta((L/u)H)\}=\exp(o(L)).
\]
Ordering children only enlarges this count; no uniqueness of their witness is assumed. The entropy bound counts arbitrary depth, as well as adaptively chosen exponents and different actual source types, and does not sum an uncontrolled number of per-layer log errors.

Taking the union of all these possible certificates proves the main rate ceiling:
\[
 \boxed{\quad
 \#\{p\in(X,2X]\text{ prime}:\ G(p)\le-\delta L,\
       p\text{ admits a certificate as in Section 1}\}
                      \le X^{1-\varkappa\delta+o(1)} .
 \quad}                                                        \tag{10}
\]
The rate applies to the specified physical architecture, not to an arbitrary root that might have a different rare-history mechanism.

The same proof even allows a moving retained-mass bound \(\theta=\theta(X)<1\) when
\[
       \frac{H}{u(1-\theta)}\longrightarrow0,\qquad
       \frac{T}{\sqrt u(1-\theta)}\longrightarrow0
\]
and the fixed palette data are uniform as above. These are precisely what the all-node entropy and residual errors in (5)--(8) require. The leaf error budget remains \(o(L)\) from the leaf mass bound without this extra denominator. This is an explicit restriction on claiming a new result by making the selected recursive fraction arbitrarily close to one. In particular the near-full **height** of an unrestricted mixed selector, whose generic rough component may occupy most of the unpinned height, does not supply a proof of a near-one **recursively controlled low-label** fraction satisfying these conditions.

## 3. Actual finite mixtures give the matching convex-rate direction below one half

For completeness the positive rate mechanism with several independent actual source families can be realized simultaneously, rather than just inferred from the upper. Suppose for finitely many true prime source types the two-sided bracket and positive counts at all large dyads are
\[
 G(q)=-(\delta_r+o(1))\log q,\qquad
 \#\mathcal B_r(V)\ge Y\exp\{-(I_r+o(1))V\}.
\]
Fix log-height fractions \(\beta_r>0\) for one selected label from each type (or finitely many specified slots), and a pin fraction \(\alpha\ge0\) for known below-cutoff terminal powers. Suppose \(\alpha+\sum_r\beta_r<1/2\) with fixed margin. Choose actual \(q_r\) from the source dyad of height \(\beta_r L\); take a fixed known terminal power \(A\) of log-height \(\alpha L+O(1)\), or \(A=1\) when \(\alpha=0\). The product \(d=A\prod_r q_r\) lies in the strict half-power range. Different ordered choices may give the same product, but their multiplicity is bounded by the fixed number of slots factorial, since their labels are polynomial-height true primes and disjoint from the fixed terminal palette. Repeated selected labels are allowed. The genuine relative GRH AP lower therefore supplies a labelled positive mass at least
\[
   \frac X L\exp\left\{-\left(\alpha+\sum_r I_r\beta_r+o(1)\right)L\right\}.
\]
Every physical parent has at most a fixed number of the selected polynomial-height child prime occurrences, and a bounded number of ways to choose the finitely many slots among them. The fixed prescribed pin \(A\) causes no further multiplicity. Ordinary residual moment deletion, or R74's actual relative square-root budget, yields the true parent deficit
\[
        -G(p)=\left(a_0\alpha+\sum_r\delta_r\beta_r+o(1)\right)L
\]
on positive relative mass. Thus finite mixtures achieve the **ordinary convex rate combination** with the actual source family counts and no simulation. They do not require equal child heights or a hypothetical independently prime cofactor. This includes the option of mixing source types with different rate-to-deficit slopes; a type with a genuinely better slope improves the available rate, but that better type must be supplied independently. Ordinary recurrence does not guarantee its existence.

The ceiling (10) is a different assertion from this one-step lower. It applies to all depths and arbitrary mixed-source certificates within the stated mass and entropy regime, and proves that further adaptive rearrangement of the same available slopes cannot improve the leading rate. For R68's actual fixed-proportion negative source families the leading upper and lower rate are \(I_r=\delta_r/a_0\) (its upper uses the adaptive known-terminal-power pin's height). The R68 adaptive gain is a strictly useful subleading \(\exp(cL/\ell_j(L))\), not a change to that \(I_r\). Cheap R67 fixed-iterlog families do not contribute a linear deficit uniformly at heights \(u\to\infty\). Therefore for the architecture using these families and fixed known pins, the bound (10) has \(\varkappa=1/a_0\), and gives exactly \(X^{1-\delta/a_0+o(1)}\) as a ceiling at fixed parameter \(\delta\). The R68 actual lower meets this leading exponent in its stated range.

## 4. Flattening multiple near-full mixed blocks does not itself change the rate

The R73--74 near-full mixed selector with a generic rough complement changes the log-height of the selected modulus, not the original negative controlled mass. In fact there is a useful explicit flattening rule even when a single actual parent uses **several** such mixed blocks at once.

Allow a selected actual internal prime \(p_v\) to have, in addition to any fixed-palette pins, some chosen integer subproducts \(D_i=d_i b_i\) of its true \(D(p_v)\). Their literal prime-factor occurrences are disjoint (so the product of the \(D_i\)'s and the explicit remaining factors really divides \(D(p_v)\)). Suppose each has \(\log D_i\ge u\), the lower prescribed source part satisfies
\[
        \log d_i\le\theta_0\log D_i \quad(\theta_0<1\text{ fixed}),
        \qquad A(b_i)\le T\sqrt{\log D_i},
\]
where \(A\) is the positive literal absolute charge of R74 and \(T=o(\sqrt u)\). This includes its controlled normal rough complements. Require the factors chosen from the low parts \(d_i\) to be assigned either to genuine recursively controlled prime children of log-height at least \(u\) or to the indicated finite-palette pins; any remaining unassigned factors need to be controlled within the normal remainder. The additional real remainder outside these blocks has \(G\ge-o(v_v)\) uniformly, for example by a bound \(T\sqrt{v_v}\) or a deterministic small log-height bound. These conditions assert actual witnesses, not a product of separate marginal events.

Flatten all chosen controlled prime-factor occurrences of the \(d_i\)'s into the children of this **one** parent, and multiply together the finite-palette pins. Their sum of controlled log heights is at most
\[
       \sum_i\log d_i\le\theta_0\sum_i\log D_i
                          \le\theta_0(\log p_v+O(1)).
\]
Hence the flattened recursion satisfies (2) for any fixed \(\theta>\theta_0\) when \(u\) is large. The total unexplained negative contribution of all the \(b_i\)'s is at most
\[
         T\sum_i\sqrt{\log D_i}
             \le (T/\sqrt u)\sum_i\log D_i
             \le O(T/\sqrt u)\,v_v=o(v_v).
\]
Including the normal extra remainder gives (3) in the slightly more general form \(G(a_v)\ge-\varepsilon'_u v_v\), \(\varepsilon'_u=o(1)\) uniformly. The proof of (6) and (10) is unchanged with this form, since the total node log-height is \(O_\theta(L)\). With a moving \(\theta\), require \(\varepsilon'_u/(1-\theta)=o(1)\) in place of the corresponding square-root residual condition. There is no additional entropy cost for a choice of the auxiliary block grouping: the upper count of the flattened certificate drops all those grouping restrictions. In particular a number of mixed composite blocks occupying nearly all the integer parent height does not turn their proportionately smaller specified low-source mass into a near-full recursively controlled negative source. Mere generic rough-complement grouping therefore cannot change the leading rate ceiling.

We do **not** assert that every possible construction or every prime genealogy admits this flattening with a fixed \(\theta<1\). For example a low rare auxiliary source whose history deficit is itself fixed-linear and not paid for by a preceding controlled fraction would be extra arithmetic information not captured by the normal \(b_i\) assumption. Nor do we multiply a one-node residual probability through a growing tree: the actual residual conditions are predicates of the counted certificate, not automatically guaranteed by (5) or by iteration of a relative lower.

**Status.** Equations (7)--(10) give a uniform, physically labelled rate ceiling for heterogeneous genuine-source mixing at arbitrary depth, including variable shapes and adaptive known-terminal-power pins. Below one half the finite mixture's positive rate is attained by the explicit same-parent construction in Section 3. This excludes a leading fixed-proportion rate improvement by the indicated recursive architecture using the presently supplied source slopes alone, even though subleading iterlog improvements remain possible. A new independently supplied better source, a true fixed-linear negative residual on additional mass, or a selection mechanism with fundamentally different controlled-mass/error budget is outside this ceiling. No upper on all true low-history roots, no new twin endpoint, and no proof of twin-prime infinitude is claimed.
