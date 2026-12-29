# R58: deep genuine binary macro-branching at polynomial-log rarity

Paper continuation of R57's [growing major branches](growing-major-branch-moderate-deficit.md). The lower uses the stated external Hughes Theorem 12/Lemma 14 through R21/R55 and the R55 fixed Gaussian/second-moment theorem. A new residual estimate *inside* the bounded marked complementary weight makes repeated major-branch selection possible. The resulting true same-root deficit reaches \(\sqrt{\log X\log\log X}\) with a binary selected tree of depth \(\asymp\log\log\log X\); the preceding comparable first-generation construction stopped at \(\sqrt{\log X\log\log X/\log\log\log X}\). We also prove a matching-order exponential density budget for this selected tree shape using only a classical upper sieve. No linear rare deficit or new twin endpoint is inferred.

## 1. Same actual observable and the result

Use the R57 fixed completely additive \(G\), of mean log slope zero, \(G(q)=O(\log q)\), local shift discrepancy \(G(q)-G(D(q))=O(1)\), bounded on actual terminals and with positive R55 Gaussian variance. Under the finite-terminal alternative one may take \(G=F-c_F\log\) for the actual internal label-23 count. Unconditionally with respect to terminal-set size one may instead take the R56 fixed compensated coordinate \(F-a_Y(\log-B_Y)\). Its bounded-terminal, zero-slope and positive-variance properties have been checked in R57. The latter comparison is for this compensated coordinate, not an independently obtained fractional deficit in \(F\).

Write \(L=\log X\), \(H=\log L\), fix \(\gamma>0\), and put
\[
 D=\lfloor\log_2(\gamma H)\rfloor,\qquad K=2^D\asymp_\gamma H .
\]
Here D denotes a depth parameter; in this note we write \(d_{\rm nb}(p)=p-2e(p)\) for the eligible arithmetic neighbor to distinguish it from D. Fix a sufficiently small \(\epsilon>0\) and define the residual fractions at remaining depth \(j\ge1\) by
\[
                         \delta_j=\epsilon/(j+1)^2 .
\]
We prove a true prime cohort in \((X,2X]\) of cardinality
\[
                      \boxed{\gg (X/L)e^{-C_G K}}\,,                 \tag{1}
\]
where the fixed constant may depend on \(\epsilon,G\), containing a selected binary macro-tree of D generations at each root. A selected internal occurrence \(p\), in a dyad of lower log-height \(v\) and remaining depth \(j\), has the genuine decomposition
\[
 d_{\rm nb}(p)=a q_1q_2,\qquad
 \log q_i\in(\tfrac12+O(\delta_j))v,\qquad
                 2\delta_j v\le\log a\le3\delta_j v+O(1).
                                                                    \tag{2}
\]
The two selected prime children are distinct and each has only one occurrence at that node; every other actual child belongs to the integer cofactor \(a\). The selected macro-tree retains all those cofactors as full residual subtrees in the additive evaluation; they are never replaced by a model tree. It satisfies
\[
 |G(a)|\le C_R\sqrt{\delta_j v}
 \quad\hbox{at all selected nodes},
 \qquad
 -A_0\sqrt{\log q}\le G(q)\le -a_0\sqrt{\log q}
 \quad\hbox{at all } K\hbox{ selected bottom occurrences},           \tag{3}
\]
for fixed constants \(A_0>a_0>0\), \(C_R>0\). In particular
\[
                \boxed{G(p)\le-c_G'\sqrt{KL}
                              \le-c_G''\sqrt{L H}}\,.                \tag{4}
\]
The constants \(c_G',c_G''\) here are positive deficit constants, not the log slope of G (which is zero). The proofs allow repeated equal labels at different nodes, counted with their literal multiplicities. The prime count in (1) is of distinct roots, not paths.

## 2. A uniform ordinary-model residual second moment

An estimate for the arithmetic cofactor conditional on all major factors cannot be inferred from the unconditional integer moment bound alone: throwing away primality before the comparison would cost an extra factor v in the prime normalization. We use a bounded test *within* the original marked comparison instead.

Let \(P=e^v\) be a parent dyad. Fix a product \(d=q_1q_2\) of actual distinct prime children of logs comparable to \(v/2\), with
\[
                V=P/d,\qquad W=\log V\asymp\delta v,\qquad
                v/(\log v)^C\ll W\ll v ,
\]
for a fixed C, and both q_i above all primes up to \(w=v^B\). The Cramér exponent B will be fixed by Hughes's prescribed accuracy. All interval estimates below apply to \(a\in[V/2,3V]\); endpoints may be narrowed to the exact eligible parent interval. For either sign \(e=\pm1\), use the nonnegative model weight
\(\Lambda_w(da+2e)\). We show
\[
           \boxed{\ \sum_{V/2\le a\le3V,\ (a,6)=1}
                 \Lambda_w(da+2e)\,|G(a)|^2\ll_G V W.\ }           \tag{5}
\]
For each fixed B this holds at sufficiently large v. The leading upper constant may be taken independent of B; the starting height is allowed to depend on B.

First, for any divisor pin \(c\le V\exp(-W^\alpha)/3\), where \(0<\alpha<1\) is fixed, with at most two distinct prime factors, the normalized model count of \(c\mid a\) in \([V/2,3V]\) is \(O(V/c)\), uniformly in d. Indeed \(a=cb\), with free interval length \(\asymp V/c\ge e^{W^\alpha}\), and at every prime up to w not dividing c precisely one residue of b is forbidden. The normalizing factors cancel those local densities. At a prime dividing c the fixed residue is nonzero except for the finite primes dividing 2, whose exceptional factors can be upper bounded by constants; the possible factor \(\prod_{\ell\mid c,\ \ell\le w}(1-1/\ell)^{-1}\) is bounded because c has at most two distinct prime factors. No prime factor of d is below w. Truncate ordinary inclusion-exclusion at two consecutive orders of size \(\log v\), as in R04 (4): \(W^\alpha\gg(\log v)^2\) uniformly on this range, while the logarithm of the number of intersections is \(O_B((\log v)^2)\). This yields the bound with a fixed constant independent of B once v is sufficiently large. When c=1 the same counting in the required reduced sign class modulo six, on the exact \(P<da+2e\le2P\) interval, gives model main \(V/2+o(V)\).

The trivial bound \(\Lambda_w(n)\ll_B\log v\) is used only in negligible errors. Delete the integers a with any prime power \(q^\ell\mid a\), \(\ell\ge2\), \(q^\ell>V^{1/8}\). The ordinary integer count is \(O(V^{1-c})\) for an absolute \(c>0\) by convergence of \(\sum_{q,\ell\ge2}(q^\ell)^{-3/4}\), since \(q^\ell\le3V\). Their whole contribution is \(O_B(V^{1-c} W^2\log v)=o(VW)\) using \(|G(a)|\ll W\).

Split the rest of the completely additive evaluation into small prime-power terms \(\sum_{q^\ell\mid a,\ q^\ell\le V^{1/8}}G(q)\) and remaining distinct primes \(q>V^{1/8}\) (additional large powers have just been deleted). Expand the square of the absolute small sum positively. A pair lcm pin is at most \(V^{1/4}\), has at most two distinct prime factors, and is covered by the normalized model bound. For equal q its exponent sum costs \(\sum_{\ell,r\ge1}q^{-\max(\ell,r)}=O(1/q)\), and for distinct q the sums cost \(O(1/(q q'))\). R55 reciprocal-prime moment and dyadic summation give
\[
            \sum_{q\le3V}G(q)^2/q\ll W,\qquad
            \sum_{q\le3V}|G(q)|/q\ll\sqrt W
\]
(the latter by Cauchy on individual dyads and summation). Thus the small part costs \(O(VW)\).

For the remaining part there are at most an absolute fixed number of distinct primes in each a. By Cauchy its square is \(O(\sum|G(q)|^2)\). Up to \(q\le V\exp(-W^\alpha)/3\), use the same uniform \(O(V/q)\) weighted pin bound, giving \(O(VW)\). For a larger q use \(a=bq\) with \(b\le9\exp(W^\alpha)\). Its actual prime interval is \([V/(2b),3V/b]\), of log-height \(\asymp W\); the R55 prime-dyad second moment implies \(\sum_{q\text{ in interval}}G(q)^2\ll V/b\). Bound the model weight trivially and sum \(1/b\), giving
\[
                      O_B(V W^\alpha\log v)=o(VW).
\]
This proves (5) with the claimed order of constants, including repeated arithmetic factors. We used the prime moments only for fixed G and fixed order two; no growing moment order or conditional prime independence appears.

In particular, whenever \(2\delta v\le W\le3\delta v\), choose \(C_1\) sufficiently large depending only on G and the fixed absolute constants in (5). In the exact sign class and eligible a interval, those actual integer cofactors with \(|G(a)|\le C_1\sqrt{\delta v}\) retain model mass at least \(V/4\) per sign for large v. This follows by Markov with the positive bound (5), since the model total per sign is \(V/2+o(V)\). The threshold constant \(C_1\) can be fixed **before** choosing B and the requested transfer accuracy.

## 3. Transferring the residual test on the same genuine parent

Use any two disjoint log-height bands as in (2), and any prescribed actual subsets of prime labels therein. Let \(\mathcal D_P\) be their product family, with every product in \([P e^{-3\delta v},P e^{-2\delta v}]\) and least factor \(>\exp(v/3)\), and put \(s=\sum_{d\in\mathcal D_P}1/d\). Assume \(\delta\) is sufficiently small and all chosen primes are above the original marker bands. As in R57, near-full size makes the product \(d\mid N\) unique for integers \(N\le3P\): a second product introduces a distinct extra large prime which cannot divide the residual of the first. Let \(J(N)\) be this zero-one indicator. Thus \(d\) is itself an actual function of N on \(J(N)=1\).

Use the original single ordered list of Hughes bands as R57, again with \(\Delta=1/20\). The marked product \(m\) contains \(K_0\) primes of log-height \(O(v^{1/4})\), where \(K_0\) is fixed by the requested accuracy. In \(N=m h\), every tag factor is disjoint from all these bands, so \(J(N)=J(h)\); if the tag exists it is the same unique physical d. The actual residual decomposes as \(a=m(h/d)\) and, by complete additivity,
\[
              G(a)=G(m)+G(h/d),\qquad
              |G(m)|\ll_G K_0 v^{1/4}=o(\sqrt{\delta v}).
\]
The little-o holds uniformly when \(\delta\gg(\log v)^{-C}\).

For each first-occupied list \(T\), use the complementary weight
\[
      \beta_T(h)=\rho_T(h) J(h)
                  1_{\{|G(h/d)|\le 2C_1\sqrt{\delta v}\}},
\]
setting it to zero when \(J(h)=0\) or \((h,6)>1\), and multiplying it where needed by the class character on h. The usual character of m is included in \(\xi(m)\). This weight is bounded by one and entirely a function of h. Thus the **original fixed-band** Theorem 12, second inequality, applies with the same fixed parameters and arbitrary fixed-log additive error, without any relative transfer assumption about the conditional cofactor law.

On the ordinary model, every row with \(J(N)=1\), \(|G(a)|\le C_1\sqrt{\delta v}\), enough markers and no squared marker prime passes the bounded test for every term of its first-marker partition; the total weight there is exactly one. Conversely any actual row contributing positive marked weight has the genuine residual bound \(|G(a)|\le3C_1\sqrt{\delta v}\) for large v. By Lemma 14 total weight is at most one even with squares, and only the first \(T\) can contribute. Thus this is a **one-sided** transfer of the good-residual set. The model omitted-marker loss for each fixed d is \(O(V v^{-1/20+o(1)})\), by the original first-marker sieve on the interval of length \(V=e^W\); marker primes are distinct from d and lie far below a fixed power of V. This model loss does not need the extra \(v/W\) from the log-weighted prime omission, since only a marked-prime lower is sought. Squared marker loss is negligible by the same multiple counting as R57. Both losses sum over d with reciprocal weights. The total actual error after summing the fixed-size marker lists is \(O_A(P v^{-A})\) for arbitrary fixed A, including prime powers. Combining with (5) and per-sign model main yields
\[
 \boxed{
 \#\{P<p\le2P:\ p\ {\rm prime},\ J(d_{\rm nb}(p))=1,\
                |G(d_{\rm nb}(p)/d)|\le C_R\sqrt{\delta v}\}
        \ \ge\ c_* P s/v-O_A(P v^{-A-1}) ,}                     \tag{6}
\]
for large P, where \(C_R=3C_1\) and \(c_*>0\) can be fixed before the choice of A. Both counts and weights use the same unique actual d. In particular, if the harmonic supply \(s\) exceeds a fixed inverse-log power, (6) is a uniform lower of the same order \(P s/v\). This holds uniformly in the prescribed actual label subsets, and for any \(\delta\) in the range used here, not just for one prescribed configuration.

## 4. A growing-depth positive induction

Choose a fixed bounded negative interval of the limiting R55 Gaussian, giving \(A_0>a_0>0\) and \(b_0>0\) such that on all sufficiently high reciprocal prime dyads at least fraction \(b_0\) satisfies the terminal condition of (3) on G (here "terminal condition" means the end of the *selected macro-tree*, not a true twin terminal). Let \(C_R\) be fixed as in §3, and now fix \(\epsilon>0\) sufficiently small, as quantified below; set \(\delta_j=\epsilon/(j+1)^2\).

At a node of remaining depth \(j\) and lower dyad log-height v take the following two windows:
\[
 \begin{split}
  [(\tfrac12-3\delta_j)v,\ (\tfrac12-\tfrac52\delta_j)v],\\
  [(\tfrac12+\tfrac14\delta_j)v,\ (\tfrac12+\tfrac12\delta_j)v].
 \end{split}                                                       \tag{7}
\]
They are disjoint; the product deficit in their full ranges is in \([2\delta_j v,3\delta_j v]\). Retain only complete dyads of the fixed ratio-two grid contained in each window and choose a prime from the recursively defined eligible class of remaining depth \(j-1\) on each such dyad. This gives a canonical definition of actual shape and residual classes within each parent dyad; it does not require separate randomness of the two children.

To specify the scales uniformly as depth grows, put \(h_j=L/2^{D-j}\) and allow lower dyad log endpoints in
\[
 \mathcal V_j=\left[
    h_j\prod_{r=j+1}^{D}(1-10\delta_r),\
    h_j\prod_{r=j+1}^{D}(1+10\delta_r)\right].
\]
Take \(\epsilon\) small enough that the endpoint products lie between two fixed positive constants, for instance \(1/2,2\), since \(\sum_r\delta_r=O(\epsilon)\). Every lower endpoint of a complete child dyad inside (7), for the given v in \(\mathcal V_j\), then belongs to \(\mathcal V_{j-1}\). In the construction \(v\asymp L/2^{D-j}\), and uniformly \(v\gg L/H\), \(\delta_j\gg 1/(\log H)^2\), hence \(\delta_j v\gg v/(\log v)^2\), and the windows contain many full dyads. All conditions of §§2--3 are uniform over these scales.

Let \(b_j\) denote the prescribed reciprocal fraction lower for the recursively selected actual prime class at every dyad with lower endpoint in \(\mathcal V_j\). The ordinary harmonic supply in either child window is at least \(c\,\delta_j b_{j-1}\), by summing complete dyads, each with total reciprocal mass comparable to \(1/v\). Distinct windows give separate actual labels, so the product harmonic supply is at least \(c^2\delta_j^2 b_{j-1}^2\). Fix a sufficiently small constant \(c_3>0\) (including the constants for converting counts to reciprocal dyad fractions) and propose the deterministic recursion
\[
                      b_j=c_3\delta_j^2 b_{j-1}^2 .
\]
Its costs are
\[
 -\log b_j
    =2^j(-\log b_0)+\sum_{r=1}^j2^{j-r}
                    (-\log c_3-2\log\delta_r)
      \le C_\epsilon 2^j,                                      \tag{8}
\]
because \(\sum_{r\ge1}2^{-r}\log(r+1)<\infty\). All relevant b_j and proposed product supplies thus exceed \(L^{-C'}\) for some fixed \(C'\), since \(2^D=K\le\gamma H\). Also \(\log v=H+O(\log H)\) uniformly. Choose one sufficiently large **fixed** transfer accuracy A (and hence fixed \(K_0,B\)) so that the additive error in (6) is \(o(P s/v)\) uniformly over these scales, even at the smallest supplied s. The omission losses have uniform relative o(1), and the leading model moment constant and \(c_3\) were fixed before A. This order avoids a circular choice of accuracy and residual bounds. The induction by (6) now proves every asserted b_j, including \(j=D\) on the original dyad. Converting its reciprocal fraction to actual count proves (1).

Every selected node branches into exactly the chosen two major occurrences and its actual residual cofactor. Their complete additive evaluations can be summed level by level. For each selected descendant at depth i, its log-height is bounded above and below by constants times \(L/2^i\), since all actual relative multipliers are \(1/2+O(\delta_j)\), the sum of the \(\delta_j\) along any path is \(O(\epsilon)\), and the dyad log-width errors are uniform \(O(1)\) compared to \(\delta_jv\). In fact for small enough \(\epsilon\) every bottom log-height is at least \(L/(2K)\), and every intermediate log-height is at most \(2L/2^i\). The negative bottom sum is therefore at most \(-a_0\sqrt{KL/2}\). The absolute sum of all selected residuals is by (3) at most
\[
 C_R\sum_{j=1}^{D}2^{D-j}\sqrt{2\delta_j L/2^{D-j}}
       \le C_R\sqrt{2KL}\sum_{j\ge1}2^{-j/2}\sqrt{\delta_j}
       \ll C_R\sqrt{\epsilon}\sqrt{KL}.
\]
Choose \(\epsilon\) so small that this costs at most one third of the bottom deficit. The exact additive recursion for G at each true nonterminal costs only \(O(1)\) in local shift error; altogether \(O(K)=o(\sqrt{KL})\). Summing the full actual hierarchy proves (4). The same summation and the other side of the bounded leaf interval in (3) show \(|G(p)|\ll\sqrt{KL}\) on these selected rows. Thus the mechanism is an explicit moderate-deviation supply at the natural \(\sqrt{L H}\) scale, not a fixed fractional log deficit.

## 5. Classical reverse density budget for the same shape

There is a matching-order actual upper that explains the limitation of continuing this depth architecture. Allow any D with \(K=2^D\) and \(L/K\) at least a sufficiently large fixed threshold depending on \(\epsilon\), in particular \(L/K\to\infty\), with the same \(\delta_j\) and scale windows (7). Ignore every constraint on G at leaves and residuals, keeping only the specified balanced binary major-child structure on genuine prime roots. In particular no analytic Gaussian or Hughes inputs are needed for the following upper.

Let \(B_j\) be an upper bound on the reciprocal prime fraction of this shape at any dyad in \(\mathcal V_j\), with \(B_0=1\). The reciprocal mass of eligible child labels in each window is \(\ll \delta_j B_{j-1}\), by PNT/Mertens over its dyads. Fix two such prime labels and \(d=q_1q_2\). Count all candidate parent primes \(p=d a\pm2\) on the free cofactor interval of length \(O(V)\), \(V=P/d\), \(\log V\asymp\delta_j v\), without any further restriction on a. The ordinary fixed-dimension prime upper sieve in the variable a gives
\[
                         \ll V/(\delta_j v)
\]
uniformly over these choices. Its slope can be very large, but every prime factor of the slope d lies above a fixed positive power of V because it has log-height \(\asymp v/2\) whereas \(\log V\le3\delta_jv\). Thus no increasing singular loss occurs at the small sifting primes. The nonzero constant is \(\pm2\); fixed small primes cost a bounded factor. The tested values exceed the sifting cutoff. There is no issue from the depth growing: \(\delta_j v\gg \epsilon(L/K)2^j/(j+1)^2\) is uniformly above any required fixed starting height when \(L/K\) exceeds a sufficiently large fixed threshold. PNT and the fixed-dimension sieve upper constants can then be used uniformly, including when that bottom height is itself fixed.

Summing over the two genuine child-label sets and converting to prime fraction on the original dyad gives
\[
                         B_j\le C_2 \delta_j B_{j-1}^2 .
\]
By making the fixed \(\epsilon\) small at the start if necessary, \(C_2\delta_j\le1/2\) throughout. Iteration gives
\[
                         \boxed{ B_D\le 2^{-(2^D-1)}}.             \tag{9}
\]
This is a true upper on the selected shape even before imposing any charge restriction; combined with (1) it proves the actual order \(\exp(-\Theta(K))\) for the attainable fractions in the constructed range, up to fixed constants in exponents.

In particular \(K/H\to\infty\) is incompatible with any fixed inverse-log density for this shape, regardless of how the residual states or terminal leaves are selected. With ordinary bounded-standardized bottom deficits and centered residual costs as above, increasing K is the only mechanism for increasing the \(\sqrt{KL}\) deficit; those actual architectures cannot reach \(L^{1/2+\eta}\) at inverse-log density for fixed \(\eta>0\). A fixed relative deficit would require \(K\asymp L\) in such an evaluation; the density budget already fails far earlier at \(K/H\to\infty\) and even gives a genuine power-small upper at \(K\asymp L\) when the bottom log-height is at least the fixed stated threshold. We do not claim that (9) applies to *all* possible genealogies, to arbitrary rare large negative bottom values, or to arbitrarily small bottom log-heights outside that fixed threshold. It is a quantitative limitation of the stated balanced near-full binary selection mechanism, not a proof that all rare low-count supply is impossible.

The first-generation bound from R57 can in fact be extended to unequal log-height children and repeats, by the independent audit's exponential-moment argument. For an integer \(n\le3X\) put \(A(n)=\sum_q v_q(n)\sqrt{\log q/L}\). Choose \(s=C\sqrt{H/\log H}\), \(\lambda=s\log H\), \(\nu=\lambda s/2\), \(g_q=\max(\lambda\sqrt{\log q/L}-\nu\log q/L,0)\). Then \(A(n)\ge s\) forces \(\sum_qv_q(n)g_q\ge(1/2+o(1))s^2\log H\), because \(\log n/L\le1+O(1/L)\). The maximum of g is \(\log H/2\), and \(e^{g_q}\le\sqrt q\) for large X. Expanding the positive divisor difference of the completely multiplicative weight with value \(e^{g_q}\) gives
\[
 \sum_{n\le3X}e^{\sum_q v_q(n)g_q}
 \le 3X\prod_{q\le3X}\left(1+\frac{e^{g_q}-1}{q-e^{g_q}}\right).
\]
The log Euler product is \(o(H)\): for \(\log q\le L/\lambda^2\), \(g_q\le1\) and the weighted harmonic sum \(\lambda L^{-1/2}\sum\sqrt{\log q}/q\ll1\); the remaining reciprocal prime mass is \(O(\log H)\), and \(e^g\le\sqrt H\). Hence the integer tail is
\[
            \#\{n\le3X:A(n)\ge s\}\ll X/L^{C^2/2-o(1)}.
\]
It can be made smaller than any prescribed fixed inverse-log scale by fixing C large enough, and applies to the eligible neighbors of primes by translation (at most two preimages). Thus even unequal first-generation labels and repetitions cannot defeat the single-generation \(\sqrt{L H/\log H}\) budget when their deficits are uniformly \(O(\sqrt{\log q})\). In contrast the genuine hierarchy constructed here reaches \(\sqrt{L H}\), beyond that first-generation budget. The difference is due to the multiplicative branching of actual subtrees, not a growing-arity call to a fixed-arity comparison.

**Status.** The hierarchy and its residual conditions give a new real positive moderate-deviation lower for same-prime roots, with a proved exponential selection budget. A rare fractional slope deficit on an inverse-log-density cohort, or independent zero-count/terminal supply, remains unproved. The new upper applies to the specified architecture, and a different mechanism for extreme bottom labels or other full-tree constraints is not excluded.

## 6. The same-tree budget for rare extreme bottom labels

One may make the seed obstruction more precise without imposing bounded standardized deviations at bottom leaves. Keep the actual balanced selected shape of §5, and fix a threshold \(b>0\). Let \(N_b(p)\) count, with literal multiplicities, its selected bottom occurrences q satisfying \(G(q)\le-b\log q\). Write \(\mu_*=\sup_{v\in\mathcal V_0}\pi_v(G(q)\le-b\log q)\) for their maximal ordinary reciprocal dyad fraction. The shape uses actual two-label products, unique at each node as before, and a specified grid dyad for each child. Thus \(N_b(p)\) is a well-defined additive count across the chosen two subtrees; distinct branches may use the same actual prime label.

For \(z\ge1\), bound
\[
 M_j(z)=\sup_{v\in\mathcal V_j}E_{\pi_v}
        [1_{\{\text{selected shape of depth }j\}}\,z^{N_b(p)}].
\]
For a fixed actual product \(d=q_1q_2\) the two child weights \(z^{N_b(q_i)}\) are constants as the free cofactor a varies. Multiply the same ordinary one-form sieve upper of §5 by their product and sum over the actual child labels. This does not assume independent siblings; it is a positive upper including every permitted label pair. The weighted harmonic sum in a window is \(\ll\delta_j M_{j-1}(z)\), so
\[
       M_j(z)\le C_2\delta_j M_{j-1}(z)^2
                   \le\tfrac12 M_{j-1}(z)^2,\qquad
       M_0(z)\le1+(z-1)\mu_* .
\]
Its constants do not depend on z. If \(\mu_*=0\), no bad bottom label is available. Otherwise choose \(z=1/\mu_*\) (including the harmless case \(\mu_*=1\)). For every fixed \(0<\theta\le1\), Markov now gives
\[
 \boxed{\quad
 \pi_L\{\text{selected shape},\ N_b(p)\ge\theta K\}
       \le 2^{-(K-1)}(1+(z-1)\mu_*)^K\,z^{-\theta K}
       \le 2\mu_*^{\theta K}.\quad}                              \tag{10}
\]
This is an actual arithmetic upper for the same hierarchy even with repeats and arbitrary extreme-label sets at the bottom, not an upper based on a product probability model.

In particular suppose the centered residual conditions of (3) are kept, \(K=O(H)\), but one aims for \(G(p)\le-\varepsilon_0 L\) with any fixed \(\varepsilon_0>0\). The sum of the absolute residuals and shift errors is \(O(\sqrt{K L})=o(L)\), so the actual selected bottom sum must be at most \(-\varepsilon_0 L/2\). Each bottom log-height is comparable to \(L/K\), and the sum of those heights is at most \(2L\). Since \(|G(q)|\ll_G\log q\), choosing \(b=\varepsilon_0/8\) shows that at least \(\theta K\) bottom occurrences must satisfy \(G(q)\le-b\log q\), for some fixed \(\theta>0\): the others contribute at worst \(-\varepsilon_0 L/4\), and each remaining negative term has absolute size \(O_G(L/K)\). This yields (10) as an upper for those actual rare linear-deficit roots.

Even the R04 normal-order second-moment bound, with fixed slope zero, yields \(\mu_*\ll_{G,b,\eta}(L/K)^{-1/2+\eta}\) on these bottom dyads (one can use any fixed weaker positive exponent). Thus for growing \(K\le C H\), the fraction in (10) is \(O_J(L^{-J})\) for every fixed J. At the deepest inverse-log density regime \(K\asymp H\), any competing lower fraction \(\gg L^{-A}\) for these fixed-relative-deficit roots would in fact require \(\mu_*\ge \exp(-O_{A,\theta}(H/K))\), a nonvanishing fraction of already-extreme leaves at their own real lower height. This contradicts ordinary normal order for this bounded-residual architecture. It does not exclude a different hierarchy or large residual deviations; it explicitly shows that merely iterating the present positive moderate-branch construction cannot create the needed rare seed.
