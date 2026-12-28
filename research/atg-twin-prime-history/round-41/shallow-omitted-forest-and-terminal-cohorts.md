# Where the full terminal mass goes: the genuine omitted-factor forest

R40 follow-up to the complete shallow tree of R39, retaining the actual child occurrences \(q\le\sqrt{p+2}\). We compare that all-terminal shallow tree with the complete unpruned tree, and give uniform classical bounds on moving actual terminal rewards. The comparison identifies a concrete high-factor contribution not accounted for in the shallow tree; it does not force a terminal outside every fixed known palette. No Hughes theorem or GRH is used.

Write \(\mathcal T(p)\) for the full actual stopped prime-factor tree, \(\mathcal T_+(p)\) for its shallow subtree retaining genuine child occurrences \(q\le\sqrt{p+2}\) as in R39. Every leaf of either tree is a true twin endpoint. Let \(W_{\rm full}(p)\), \(W_+(p)\) be the sums of \(\log(t-2)\) over their respective literal terminal leaves. The shallow tree has depth \(O(\log\log p)\). Put \(L=\log X\), \(H=\log L\) and \(\beta_*=0.6411857445\ldots\) as before.

## 1. Unconditional macroscopic full leaf mass and the exact omitted forest

We first note that the full genuine terminal-log mass satisfies
\[
                  W_{\rm full}(p)\asymp\log p                 \tag{1}
\]
uniformly in true p, **without a finite-terminal hypothesis**. Indeed in the full tree let \(v\) be the number of literal leaves and \(i\) the number of internal vertices. Each internal vertex has at least two actual factors with multiplicity, so \(i\le v-1\). Let \(M(p)=\sum_{\text{full leaves }t}\log t\) (ordinary, unshifted logs). Telescoping the exact products of the actual factors gives
\[
       |M(p)-\log p|\le c_0 i,\qquad
                  c_0=\log(25/23)<0.1,
\]
because every composite eligible neighbor at an internal vertex is at least 25, and its difference from that vertex is exactly 2 in one direction. As \(M(p)\ge v\log5\), this implies
\(v\le\log p/(\log5-c_0)\) and then
\(M(p)\ge(1-c_0/(\log5-c_0))\log p\).
For every t at least 5, \(\log(t-2)\ge(\log3/\log5)\log t\). Moreover the exact shifted log inequality
\[
       \prod_{q\mid D(x)}(q-2)^{v_q(D(x))}
                   \le D(x)-10\le x-8<x-2
\]
at every internal x (proved in R39) also applies to the full tree. It gives \(W_{\rm full}(p)\le\log(p-2)\). Together these prove (1).

Let \(\mathcal O(p)\) be the collection of **literal first omitted child occurrences**: at each internal x of the retained tree, include the omitted child q, if present. Such a q exceeds \(\sqrt{x+2}\), and there is at most one omitted child occurrence at each retained internal vertex, since two such factors would have product \(>x+2\ge D(x)\). These first omitted nodes form an ancestor antichain of the full literal tree. Their genuine descendant subtrees are disjoint *as literal subtrees*: numerical prime labels may of course repeat between them. Their union is exactly the part of the full tree outside \(\mathcal T_+(p)\).

For any nonnegative terminal reward f, let \(W_f^{\rm full}\), \(W_f^+\) be its actual literal leaf sums in the two trees. Since both trees stop only at genuine terminal leaves, the following is an exact equality:
\[
       W_f^{\rm full}(p)=W_f^+(p)
                               +\sum_{q\in\mathcal O(p)}
                                             W_f^{\rm full}(q). \tag{2}
\]
There is no missing artificial-leaf correction. The shifted-log deficit of the **full** factorization at a nonterminal x is
\[
       \Delta_{\rm full}(x)=\log(x-2)-
                   \sum_{\text{all actual children }q}\log(q-2)>0.
\]
Telescoping just over the retained vertices and splitting the omitted child terms yields the second exact identity
\[
 \boxed{\quad
   \log(p-2)=W_+(p)+
         \sum_{q\in\mathcal O(p)}\log(q-2)
         +\sum_{\text{retained internal }x}\Delta_{\rm full}(x).
 \quad}                                                        \tag{3}
\]
In particular no branch mass is double counted. This refines the shallow budget of R39 by showing which part is carried by genuinely omitted large factors rather than the positive local deficits.

Now fix a sufficiently small \(\epsilon>0\) with \(2\epsilon<1-\beta_*\). R39's actual mean size and shifted mass bounds imply that, on true prime root probability \(1-O_\epsilon(L^{-\epsilon/2})\) in \((X,2X]\), both
\[
               \#\mathcal T_+(p)\le L^{\beta_*+\epsilon},
                       \qquad W_+(p)\le L^{\beta_*+\epsilon}.
\]
By (1),(2), for these roots \(W_+(p)=o(W_{\rm full}(p))\), and
\[
     \sum_{q\in\mathcal O(p)}W_{\rm full}(q)
               =(1-o(1))W_{\rm full}(p)\asymp L,\qquad
     \sum_{q\in\mathcal O(p)}\log(q-2)\asymp L .
\]
The second assertion uses the upper in (1) for each omitted root and (3). In particular the number of omitted nodes is not being confused with the actual log mass they carry.

More sharply put \(K=L^{1-\beta_*-2\epsilon}\). The number of omitted roots is at most \(\#\mathcal T_+(p)\), so
\[
 \sum_{\substack{q\in\mathcal O(p)\\\log q\le K}}\log(q-2)
                \le K\,\#\mathcal T_+(p)\le L^{1-\epsilon}.
\]
Again \(W_{\rm full}(q)\le\log(q-2)\) on every such subtree. Therefore
\[
 \boxed{\qquad
      \sum_{\substack{q\in\mathcal O(p)\\
               q>\exp(L^{1-\beta_*-2\epsilon})}}W_{\rm full}(q)
                     =(1-o(1))W_{\rm full}(p).
 \qquad}                                                       \tag{4}
\]
In words, on ordinary typical true roots nearly all actual full terminal-log mass lies behind the omitted, genuinely large-factor branches. This is true whether the eventual terminal labels are finite or infinite.

Under a finite true terminal set S, every literal terminal leaf weight is additionally bounded between \(\log3\) and \(\max_{t\in S}\log(t-2)\). Thus the full literal leaf count is \(\asymp_S L\), and the same reasoning shows that a fraction \(1-o(1)\) of those literal leaf occurrences lies in the high omitted forest in (4). The retained tree's small size and all-real-terminal property are therefore compatible with a much larger population of full leaf occurrences using those very same finitely many labels. The actual omitted forest, not an independent hypothetical subtree, is the identified place where the rest of the mass can reside.

## 2. Uniform moving high-terminal contribution in the shallow tree

The average bound of R39 also has a useful uniform version for high terminal thresholds. It avoids any need to take a limiting coefficient in its log-exponent result.

For \(Y\ge5\) let \(f_{\ge Y}(t)=\log(t-2){\bf1}_{t\in E,\ t\ge Y}\) and \(W_{\ge Y}^+(p)\) be its actual shallow leaf sum. If \(2X<Y\) it is identically zero on the root dyad, because all labels descend. For every fixed \(\beta>\beta_*\), uniformly for \(X\ge Y/2\),
\[
 \boxed{\quad
       \mathbb E_{\nu_X} W_{\ge Y}^+(p)
                 \ll_\beta \max\{1,L/\log Y\}^{\beta}.
 \quad}                                                        \tag{5}
\]
The same conclusion holds for any reward \(0\le f\le f_{\ge Y}\) on the actual terminal set. In particular, when \(Y=\exp(L^a)\) for fixed \(0<a<1\), the contribution of these high true terminal leaves to the shallow mean is a fraction tending to zero of its total mean \(L^{\beta_*+o(1)}\). Their mean *number* of literal occurrences is at most the right side of (5) divided by \(\log(Y-2)\).

Here is a verification with constants independent of the moving Y. It suffices to prove (5) for \(\beta\in(\beta_*,1)\). Use the harmonic-log dyad functional of R39
\[
           J_f(X)=(\log2)^{-1}\sum_{X<p\le2X}
                            \frac{\log p}{p}W_f^+(p).
\]
Its comparison (9) is uniform in f for \(0\le f(t)\le\log(t-2)\):
\[
 J_f(X)\le\sum_{q\le X^\theta}W_f^+(q)/q+
       C\sum_{X^\theta<q\le\sqrt{2X+2}}W_f^+(q)/q+O_\theta(1),
                                                                    \tag{6}
\]
with the same absolute tail constant C, any fixed \(\theta<1/2\). This is the actual BV/BT recursion, higher powers and true terminal root terms already paid uniformly. Choose \(\theta\) so close to one half that
\[
         \frac{\theta^\beta+
                  C((1/2)^\beta-\theta^\beta)}{\beta}<1,
\]
as in R39. Put \(U=\log Y\). Since \(W_f^+(q)=0\) for q below Y, all nonzero child sums start at Y. As a base, whenever \(\sqrt{2X+2}<Y\) no retained child of any root in the dyad contributes to this reward. Only a true terminal root itself can contribute, with mean \(O(1)\) by the ordinary two-prime upper sieve. In particular this controls the initial log-height range from \(U-\log2\) up to \(2U-O(1)\).

Induct \(J_f(X)\le C_1\max(1,L/U)^\beta\) at all larger scales. In each younger label dyad with left log-height v at least \(U-\log2\), the corresponding reciprocal W mass is at most
\[
     (\log2)\,J_f(e^v)/v
             \le (1+O(1/U))C_1 U^{-\beta}(\log2)v^{\beta-1}.
\]
All earlier dyads have zero contribution if their upper endpoint is below Y. The two dyadic sums in (6), enlarged at their endpoints, give the same two log-variable integrals as in R39 multiplied by \(C_1 U^{-\beta}\):
\[
    (\theta L)^\beta/\beta,\qquad
       \big(((1/2)L)^\beta-(\theta L)^\beta\big)/\beta.
\]
Integrating from zero in the first sum merely overcounts its missing low part; the second may likewise overcount its portion below U. The fixed log-mesh error and endpoint error are \(O(C_1/U)\), since the actual dyads start at \(v\ge U-O(1)\) and \(\beta-1<0\). Relative to \(C_1\max(1,L/U)^\beta\) this is uniformly small for large U, and the strict coefficient margin closes the induction after taking \(C_1\) large to absorb the \(O(1)\) in (6). All child dyads have left endpoint \(<X/2\) at the large scales, so the induction is the same legitimate younger-dyad induction as in R39. For bounded Y its finitely bounded range is covered by the original R39 upper with a single enlarged constant. Equivalence of the dyad measures proves (5).

Combining (5) for \(\beta=\beta_*+\epsilon\) with the R39 total mean lower \(L^{\beta_*-\epsilon}\), and choosing \(\epsilon>0\) sufficiently small in terms of a, proves the vanishing relative contribution just stated. This is an **upper** on high terminal rewards, not a positive new-leaf signal. It illustrates why large shallow mean mass does not force high new terminals even when infinitely many might exist.

## 3. A uniform moving-tag mean lower when real labels are supplied

For contrast, one can obtain a uniform mean lower for a supplied actual cohort, rather than only the fixed-label lower of R39. Let \(A\subset E\) be nonempty finite with all its labels at least the fixed threshold \(t_0\) of R36, put \(m=w(A)\), \(Z=\max A\), and choose fixed \(0<\theta_0<1/2,\sigma>0\). Use its classical support scale
\[
             V_A=\max\{1,\log(2Z),m^{-\sigma}\}
                         \max\{1,m^{-1/\beta_{\theta_0}}\}.
\]
Let the actual reward f be nonnegative bounded by \(C_f\log(t-2)\) everywhere on E, and satisfy \(f(t)\ge w_0\ge1\) on A. Then for every fixed \(0<\beta<\beta_*\), uniformly for \(L\ge C V_A\),
\[
 \boxed{\quad
       \mathbb E_{\nu_X} W_f^+(p)
                      \gg_{\beta,\theta_0,\sigma,C_f}
                               w_0 (L/V_A)^\beta .
 \quad}                                                        \tag{7}
\]
The mass m and height Z here are those of the **actually existing** tag A. If A is absent there is no such lower.

To verify uniformity, the classical shallow support theorem R38/R39 implies that at every root log-height \(u\ge U_0=C_0 V_A\) the actual shallow tree encounters A on root measure at least one half. The proof there counts an actual retained occurrence, so \(J_f(e^u)\gg w_0\) on every such dyad, using the fixed ratio of its measure to \(\nu_{e^u}\). This is an initial lower with no unknown full-depth ancestor premise.

Choose fixed \(\theta<1/2\) close enough to one half that \(\theta^\beta/\beta>1\). Retain the same BV lower (8) of R39, uniform in this nonnegative bounded reward. Let \(\eta>0\) with \((1-\eta)\theta^\beta/\beta>1\). When \(L\ge U_0\) and its fixed constant is large enough, \(X^\theta\ge Z\), and the actual q-sum in that lower contains at least \(w_0 m\) from the terminal roots in A. Since \(U_0\ge C_0 m^{-\sigma}\) for small m, take a fixed BV saving \(J>1/\sigma\) and enlarge \(C_0\) to absorb its arbitrary fixed additive error into \(\eta w_0 m\). This gives uniformly
\[
          J_f(X)\ge(1-\eta)\sum_{q\le X^\theta}W_f^+(q)/q .
\]
Induct \(J_f(X)\ge k w_0(L/U_0)^\beta\) for \(L\ge U_0\), with k a sufficiently small fixed positive constant. On the base \(U_0\le L\le M U_0\) for any sufficiently large fixed M this follows from the above support lower. At larger L keep only whole younger dyads with left log-height \(v\ge U_0\) below \(X^\theta\). The lower (7) of R39 for their reciprocal sum gives the log-variable bound
\[
   \sum_{q\le X^\theta}W_f^+(q)/q
       \ge k w_0 U_0^{-\beta}
            \left(\frac{(\theta L)^\beta-U_0^\beta}{\beta}
                      -O(U_0^{\beta-1}+L^{\beta-1})\right).
\]
Here the weight of an included dyad is at least \((\log2)J_f(e^v)/(v+\log2)\); its Riemann error summed over the whole interval is \(O(U_0^{\beta-1})\), with the analogous high-end endpoint error. Choose M large enough and then the fixed base constant large enough that the strict coefficient margin closes the induction. This proves (7), with all constants independent of the arbitrary supplied tag A.

For example for any nonempty singleton true terminal \(t\), take \(f={\bf1}_{\{t\}}\) and fix a number \(a>1/\beta_*\). Choose the classical support parameters so that \(1/\beta_{\theta_0}+\sigma<a\); then \(V_{\{t\}}\ll t^a\). It follows that
\[
            \mathbb E_{\nu_X}N_t^+(p)
                       \gg_{\beta,a} (L/t^a)^\beta
                     \qquad(L\ge C_{\beta,a}t^a),              \tag{8}
\]
where \(N_t^+\) counts the actual shallow literal terminal leaves with label t. The finitely many small fixed t are handled by the same retained fixed-progression parent used in R38/39, with constants absorbed, or directly by the fixed terminal lower of R39. Thus (8) supplies a uniform moving-t mean lower, using the actual existing label itself. For all \(t\le L^c\) with \(c<\beta_*\) one can choose \(a\) so that \(ac<1\), giving a positive mean power of L. This concerns mean multiplicity; the separately proved R37--39 typical positive-power bounds have different quantifiers.

## 4. Why these comparisons still do not force a new endpoint

The actual complete shallow-to-terminal tree has sharp average log-exponent \(\beta_*\), and the same exponent already appears on the contribution of one known terminal alone, as in R39. The new uniform high-terminal reward upper (5) is consistent with a fixed finite palette, while (7)--(8) give positive moving-reward lower only when the label or cohort is already present. Neither yields a positive residual beyond all known labels.

Furthermore (4) identifies exactly where the remaining full terminal mass goes: it lies in real large-factor subtrees omitted by the shallow rule, with overwhelmingly dominant log mass. Under finite S the extra full literal leaves in those subtrees can all carry S labels again; their number and shifted mass satisfy the bounds here without requiring an additional endpoint. Thus the scalar mass/size and true stopping geometry provide a concrete budget comparison but not yet a mechanism that prevents exhaustion by a finite endpoint palette. Such a mechanism would need a new relation involving the actual labels of the omitted factors or a genuinely positive terminal reward outside every fixed supplied list. We have not obtained either and do not claim twin infinitude.
