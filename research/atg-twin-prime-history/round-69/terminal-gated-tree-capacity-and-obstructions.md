# R69: exact signed terminal-residue tree capacity, optimized entropy restriction, and obstructions to scalar proofs

This is a finite-tree counting criterion under the *hypothetical finite terminal palette*. It uses the actual signed parent relation, not unrestricted tree size alone. We obtain a strictly stronger necessary entropy inequality, an exact finite-monoid supersolution test for unordered trees, and obstructions to scalar/ordered capacity claims near the observed finite-sample weights. No actual slope values, finiteness of the terminal palette, or twin-prime infinitude are established.

## 1. Critical divergence and the leaf dictionary

Suppose the actual terminal set \(E\) of both endpoints of twin pairs were finite. Index **each distinct terminal prime** \(t\in E\) separately, not a merged pair color. Let \(N_t(n)\) count literal terminal leaves of that label in the actual stopped history, with multiplicity, and \(c_t\) its R55/R04 asymptotic log slope. As in the positive-slope proof of R55 variance-gap, each fixed terminal label gives a nonnegative additive count, has a positive seed \(N_t(t)=1\), and the nonterminal shift relation and BV imply the same positive-slope argument. Thus in this finite-palette setting take \(c_t>0\), \(A=\sum_t c_t>0\), \(\pi_t=c_t/A\), and \(H(\pi)=-\sum_t\pi_t\log\pi_t\). The total leaf-count slope is \(A\).

Consider any weights \(0<z_t<1\) with
\[
 \sum_t c_t(-\log z_t)=1,\qquad
 w(p)=\prod_t z_t^{N_t(p)}.
 \tag{1}
\]
The real additive cost \(F_z(p)=-\log w(p)\) has slope 1 and bounded terminal rewards. The nonterminal shift equality is exact and the finitely many terminal exceptions satisfy the fixed bounded local discrepancy required in R55 (even \(O(1/p)\) with a constant depending on this finite palette and weights). This cost is not a multiple of log: on a nonterminal root such a proportionality, together with the shift relation, forces the multiple to be zero since \(D(p)\ne p\), whereas the leaf costs are positive. The [R55 variance positivity](https://github.com/tara-sooo/A166944-Lean/blob/59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a/research/atg-twin-prime-history/round-55/positive.md) and [finite-terminal Gaussian law](https://github.com/tara-sooo/A166944-Lean/blob/59dbcdefcb1a9842aa96ca6865b46f3e6eb0f79a/research/atg-twin-prime-history/round-55/gaussian.md) (with their stated Hughes dependencies) give a fixed positive fraction of genuine prime roots in every sufficiently large dyad with \(F_z(p)-\log p\le-k\sqrt{\log X}\), for a fixed \(k>0\). By partial summation at the outer root or bounded ratio for this event the ordinary prime count there is \(\gg X/\log X\). Therefore
\[
 \sum_{X<p\le2X}w(p)\gg\frac{\exp(k\sqrt{\log X})}{\log X}.
 \tag{2}
\]
In particular the weighted sum of actual primes diverges. This is already an R55 Gaussian consequence conditional on finite \(E\); no independent lower on new terminals is used. Any finite upper count by a grammar containing all actual prime histories at these weights is impossible.

The unconstrained entropy choice for (1) is
\[
 Z=e^{H(\pi)-1/A},\qquad z_t=Z\pi_t. \tag{3}
\]
It minimizes \(\sum_t z_t\) under the weighted logarithmic constraint, by Jensen applied to \(z_t/\pi_t\). This choice need not give all \(z_t<1\) at a large \(Z\); every convergence condition below concerns small total \(Z<1\), when all weights in (3), and in the specified perturbation, satisfy the required strict bounds. If the unrestricted optimizer lies outside this small region the corresponding necessary small-\(Z\) exclusion is already satisfied.

## 2. The signed finite monoid of actual tree residues

For a real prime \(p>3\) let \(e(p)=\pm1\) represent \(p\bmod6\) and \(U_p=e(p)p\). If \(p\) is nonterminal, its children \(q_i\) are the genuine prime factors of \(D(p)=p-2e(p)\), repeated with multiplicity. Since \(\prod_i e(q_i)=-e(p)\),
\[
                 U_p=2-\prod_i U_{q_i}. \tag{4}
\]
There are at least two children at every nonterminal node. Also \(U_p=1\bmod6\), already automatic in (4). These identities are exact before any modular approximation.

Choose a fixed nonempty subset of known **terminal primes** as gates, let \(M\) be their squarefree product, and let \(\mathcal R=\mathbb Z/M\mathbb Z\) be the finite multiplicative monoid. Every internal actual prime is nonterminal and hence coprime to \(M\); a terminal atom \(t\) may itself have nonunit residue when \(t\mid M\). Thus no actual small internal node needs to be excepted for such a choice of gates. If additional nonterminal primes are included among the gate moduli, one must prune/collapse the known full histories at those primes into dedicated atoms with their exact leaf weights; they cannot be banned themselves. The following grammar is stated for terminal gates, where the original leaf dictionary suffices.

Write \(e_r\) for the monoid basis at \(r\), use multiplication (convolution) \(e_r*e_s=e_{rs}\) and unit \(e_1\), and put \(\mathbf a=\sum_t z_t e_{U_t\bmod M}\). Let \(\Gamma\) be the positive linear map on product states
\[
 \Gamma e_s=\begin{cases}e_{2-s},&(2-s,M)=1,\\0,&(2-s,M)>1.\end{cases}
\]
Annotate each syntax tree by its residue using (4). All actual prime histories belong to this residue-gated syntax class: leaves are the particular terminal labels and the root of a permitted internal multiset/sequence of at least two children must pass \(\Gamma\). A syntax tree evaluates to a unique signed integer by (4); consequently even if many syntactic trees are false or duplicate the same value, actual distinct root primes can be injected into this class. The weight of each actual tree is exactly \(w(p)\). This is why a finite sum of all syntax weights contradicts (2), without a primality assertion for the grammar itself.

For ordered children, the height recursion for total residue masses \(x\) is
\[
             \Phi_{\rm ord}(x)=\mathbf a+
                        \Gamma\sum_{k\ge2}x^{*k}.                \tag{5}
\]
A componentwise finite supersolution \(x\ge\mathbf a,\ x\ge\Phi_{\rm ord}(x),\ \|x\|_1<1\) bounds all finite heights by monotonicity and geometric convergence. For unordered children the exact construction is in §4.

## 3. Strict entropy restrictions from forbidden ordered leaf pairs

For gate \(M\), define \(B_{st}=\mathbf1_{(2-U_sU_t,M)>1}\). Its ordered forbidden leaf-pair weight is \(D(\mathbf z)=\sum_{s,t}B_{st}z_s z_t\). For every iterated height mass \(S\) including all leaves, the next mass in the ordered grammar is at most
\[
                   Z+\frac{S^2}{1-S}-D(\mathbf z),
                \qquad Z=\sum_t z_t.                            \tag{6}
\]
Indeed all the forbidden pairs among actual leaf atoms are included in the *unrestricted* ordered sum and removed by the gate. Extra forbidden tuples can only improve this upper. Set \(R=3-2\sqrt2\) and \(S_*=1-1/\sqrt2\); the scalar maximum of \(S-S^2/(1-S)\) is \(R\), at \(S_*\). Hence if \(Z\le S_*\) and \(Z-D(\mathbf z)\le R\), (6) bounds every height by \(S_*\), in contradiction with (2).

At the entropy weights (3), put \(b_t=\sum_s B_{st}\pi_s\) and \(b=\sum_t\pi_t b_t\), so \(D=Z^2b\). Already the gate \(M=5\) has \(b>0\): the known leaves \(7,29\) satisfy \(U_7=7=2\bmod5,\ U_{29}=-29=1\bmod5\); their product is forbidden, and both have positive actual slope. Thus the necessary condition is strictly stronger than the generic \(Z>R\): namely \(Z>r_b\), the small positive root \(r_b-b r_b^2=R\) (which is less than \(S_*\) for \(b\le1\)). This uses actual leaf-label residues and not just their number.

We can strengthen this even after permitting the best residue-dependent perturbation of the entropy weights. For \(M=5\) let \(V=\operatorname{Var}_{\pi}(b_t)\). We have \(V>0\): the terminal leaf 5 has \(b_5=0\), whereas 7,29 have positive degree. For \(0<Z\le 0.23\) perturb the weights by
\[
       z_t(s)=Z\pi_t e^{s(b_t-b)},\qquad s=Z.
\]
The weighted log constraint (1) is preserved, because \(\sum\pi_t(b_t-b)=0\). All weights remain strictly less than one; their sum \(Z_s\le Z e^Z<S_*\) for this range. At \(s=0\) write \(D_s=D(\mathbf z(s))\); then \(Z'_0=0,\ D'_0=2Z^2V\). Also \(Z''_s\le Z e^s V\) for \(s\ge0\), and \(D_s\) is convex (positive sum of exponentials). Thus
\[
 Z_Z-D_Z\le Z-bZ^2-2Z^3V+\tfrac12 Z^3 e^Z V
               \le Z-bZ^2-VZ^3 .                               \tag{7}
\]
The unique positive root \(r_{b,V}\) of
\[
 r_{b,V}-b r_{b,V}^{\,2}-V r_{b,V}^{\,3}=3-2\sqrt2
       \qquad(0<r_{b,V}<0.23)
\]
in the indicated interval exists: \(b\in[0,1]\), \(V\le1/4\), the left side is strictly increasing there, and at \(0.23\) even \(0.23-0.23^2-0.23^3/4>R\). If \(Z\le r_{b,V}\), the perturbed positive weights satisfy the forbidden ordered-pair convergence condition (6), contradicting (2). Accordingly the finite palette must obey
\[
 \boxed{\qquad Z>r_{b,V}>r_b>R,\qquad
          A\big(H(\pi)-\log r_{b,V}\big)>1.\qquad}               \tag{8}
\]
This is a strict optimized residue-dependent entropy restriction beyond the generic ordered tree count. The same formula applies to larger products of known terminal gates for which \(V>0\). Alternatively (6) can subtract the weight of *all* forbidden leaf-only ordered tuples, computed from the finite monoid geometric series at \(\mathbf a\), for a still stronger test. No comparison of unknown slopes to measured finite-height ratios is made in (8).

## 4. Exact unordered multiset operator and a sharper scalar criterion

It is essential to distinguish ordinary ordered sequences from unordered child multiplicities. Let \(\rho=\max_t z_t<1\). In the unordered syntax class each individual internal tree has weight at most \(\rho^2\). For a finite collection of internal tree types with weights \(m_\tau\) and residues \(s_\tau\), the weight of all their child multisets is exactly
\[
     \prod_\tau(1-m_\tau e_{s_\tau})^{-1}
       =\exp_*\left(\sum_{k\ge1}\frac1k
                        \sum_\tau m_\tau^k e_{s_\tau^k}\right).
\]
For an infinite collection of finite total weight the same expression follows by positive monotone limits. This is the ordinary multiset Euler product over syntax **types**; numerically coincident weights or residues are not identified as the same type.

Separate the explicitly known leaf Euler product
\[
 L_{\mathbf a}=\prod_{t\in E}(1-z_t e_{U_t})^{-1},\qquad
 L_0=\|L_{\mathbf a}\|_1=\prod_t(1-z_t)^{-1}.
\]
For an aggregate internal mass vector \(x\ge0\), define the positive linear map \(\psi_k(e_s)=e_{s^k}\). The exact internal multiset series just displayed, if its underlying types have aggregate \(x\), is coefficientwise at most
\(\exp_*(\sum_{k\ge1}\rho^{2(k-1)}\psi_k(x)/k)\), since \(m_\tau^k\le\rho^{2(k-1)} m_\tau\). Therefore the following is a rigorous sufficient finite supersolution criterion for the **unordered** actual syntax:
\[
 \boxed{\quad
 x\ \ge\
 \Gamma\left[L_{\mathbf a}*
       \exp_*\left(\sum_{k\ge1}\frac{\rho^{2(k-1)}}{k}\psi_k(x)\right)
           -e_1-\mathbf a-x\right],\qquad x\ge0\text{ finite}.
 \quad}                                                        \tag{9}
\]
The subtractions remove the empty multiset and every one-child multiset. In the positive upper expression the \(e_1,\mathbf a,x\) contributions are literally present; after subtracting them the remaining expression is nonnegative and componentwise nondecreasing in \(x\), by expanding the leaf product and the exponential (the \(k=1\) term is exactly \(x\)). Thus height-zero internal mass 0 is bounded at every iteration by a supersolution. All finite actual prime trees embed, so (9) contradicts (2). Failure of an upper supersolution search is not by itself proof of divergence of the syntax; the upper series estimates are conservative. The tail of the \(k\)-sum is geometrically controlled by \(\rho^{2(k-1)}\), useful for rigorous finite computations if numerical weights are enclosed.

A simple improved scalar corollary retains the exact leaf Euler product. Set
\[
 \Psi=-\log(1-\rho^2)/\rho^2,
 \quad D_{\rm u}=\sum_{\substack{s\in\mathcal R\\(2-s,M)>1}}
                      (L_{\mathbf a}-e_1-\mathbf a)_s .
\]
The latter is the exact mass of **all forbidden leaf-only unordered multisets** of size at least two. If \(J\) is current total internal mass, the next total internal mass is at most
\[
 L_0 e^{\Psi J}-1-Z-J-D_{\rm u}.
\]
The right side is increasing for \(J\ge0\), and all the rejected leaf-only multisets are present independently of the internal population. Thus a finite \(J\ge0\) with
\[
                        L_0 e^{\Psi J}\le1+Z+2J+D_{\rm u}        \tag{10}
\]
suffices for convergence. The maximizing choice for right minus left is
\[
 J_*=\max\{0,\Psi^{-1}\log(2/(\Psi L_0))\}.
\]
This improves the generic unordered scalar estimate using \(\exp((Z+J)/(1-\rho))\): in fact \(L_0\le\exp(Z[-\log(1-\rho)/\rho])\), and both this exponent-per-weight and \(\Psi\) are less than \(1/(1-\rho)\); additionally \(D_{\rm u}>0\) for the example above. Unlike (5), neither (9) nor (10) requires total tree mass to be less than one.

## 5. Obstructions to extending scalar tests to large \(Z\)

There are rigorous limitations to these approaches. For the ordered grammar, for **any** nonempty finite terminal gate \(M\), place one mandatory leaf whose label is each prime dividing \(M\) at the beginning of an ordered star. Its product is \(0\bmod M\), so the parent residue is 2, a unit. Appending arbitrary ordered leaf suffixes leaves this condition unchanged, and for sufficiently long suffixes the child count is at least two. The total weight of these stars diverges whenever \(Z\ge1\), since their sum over suffix length contains a positive constant times \(\sum_{k\ge k_0}Z^k\). Thus even an exact ordered residue vector need not have finite mass at \(Z\) near or above one; at \(Z\ge1\) this construction proves divergence for all such terminal gates.

For the unordered scalar sufficient test (10), if \(Z\ge\log2\), then \(L_0\Psi>2\), since \(L_0\ge e^Z\) and \(\Psi>1\). The maximizing \(J_*\) is then zero. But \(D_{\rm u}<L_0-1-Z\), since in these gates at least one leaf-only multiset is allowed (e.g. include all guard leaves and repeat one if necessary). Hence (10) cannot hold for \(Z\ge\log2\), irrespective of the gate. This is an obstruction to the **scalar upper test**, not a proof that every corresponding unordered residue grammar diverges. A genuine vector-state contraction beyond the total-mass bound would be needed to reach the vicinity of \(Z=1\).

There is also a useful necessary *lower* grammar test. Suppose an unordered grammar at \(M\) has finite total mass \(Z+J\). For at least two distinct gates, attach one mandatory leaf of each gate label to an arbitrary multiset of children. The result always has parent residue 2 and at least two children. This is an injection from the extra multiset into an allowed root syntax tree (remove the mandatory copies), even when they were already present in the extra multiset. Its guard weight is \(C_M=\prod_{\ell\mid M}z_\ell\), so the internal mass satisfies
\[
 J\ge C_M L_0\prod_{\tau\ {\rm internal}}(1-m_\tau)^{-1}
       \ge C_M L_0 e^J.
\]
In particular \(C_M L_0\le1/e\) is necessary for that grammar to converge. For a single terminal gate \(M=\ell\) use one mandatory leaf \(\ell\), and a *nonempty* extra multiset to ensure arity at least two. The exact subtraction now gives
\[
 J\ge z_\ell(L_0e^J-1),\qquad
 \max_{J\ge0}\{J+z_\ell-z_\ell L_0 e^J\}\ge0.                   \tag{11}
\]
These are genuine divergence certificates for the unrestricted **syntax grammar** if their respective inequalities fail. They do not establish actual primes among the reset trees. For larger \(M\) the product of guard weights may be very small, so these tests need not exclude vector convergence.

## 6. Finite numerical illustration and scope

The separate finite root probe of the lead supplies rounded leaf weights from the actual-root dyad with \(X=2^{24}\): file sample_leaf_weights_2pow24.txt (187525 nonzero rows; each row an observed terminal label, its integer leaf count, an entropy-weighted sample value). These are **finite-height** frequencies, not the finite-\(E\) true slopes or entropy parameters. Reading just those supplied rows, ordinary scalar evaluation gives approximately
\[
 Z=1.0100409850,\quad \rho=z_5=0.3154887115,\quad
 L_0=3.0032289993,\quad z_5 L_0=0.9474848472 .
\]
For the single gate 5, (11)'s maximum is approximately \(-0.630566954\), so that simple unrestricted unordered grammar fails the necessary convergence test with these sample weights. Independently, at these normalized frequencies the optimized ordered-pair entropy threshold of (8) is only about 0.175290 for \(M=5\), 0.177624 for \(M=35\), and 0.179480 for \(M=385\). These are illustrative evaluations of formulas, with no numerical rounding certificate and no use as actual asymptotic inequalities. In particular the small improvement of (8) is real but cannot by itself adjudicate a sample value near one.

The strict necessary restriction (8), the finite vector supersolution criterion (9), and the scalar/guard limitations (10),(11) concern a hypothetical finite terminal dictionary and its true slopes. No general choice of gate moduli or true weights is proved to converge at the critical normalization (1), and no contradiction to finite terminals follows. The finite-output numerical experiments test only the chosen syntax bounds at finite observed frequencies. This is a paper combinatorial argument using the stated R55 inputs for the critical divergence, not a new Lean claim or a determination of true endpoint slopes.
