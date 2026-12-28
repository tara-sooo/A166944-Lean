# Classical support and multiplicity with an actual logarithmic-depth budget

R38/R39 supplement to [R36 classical unconditional support coverage](../round-36/classical-unconditional-support-coverage.md) and [R37 classical uniform multiplicity amplification](../round-37/classical-uniform-multiplicity-amplification.md). Both results in fact hold using only those **actual edges which halve the parent's logarithmic height**. This gives an explicit finite genealogical depth bound, without assuming a long path in the base. No Hughes theorem, GRH, or independent-child hypothesis enters this strengthening.

Let \(\mathcal T(p)\) be the full genuinely stopped prime-factor tree of a true root \(p>3\): a nonterminal prime has one child occurrence for each prime factor with multiplicity of \(D(p)=p-2e(p)\), while actual twin endpoints have no children. Each child is strictly smaller than its parent. For \(h\ge0\) an integer define
\[
 G_A^{\le h}=\{p:\mathcal T(p)\text{ contains a label of }A
                                  \text{ within depth }h\},
 \qquad
 N_t^{\le h}(p)=\#\{\text{literal occurrences of }t
                                  \text{ at depth }\le h\}.
\]
Depth zero is the actual root itself.

Define the **halving-pruned genuine tree** \(\mathcal T_{1/2}(p)\) recursively from \(\mathcal T(p)\) by retaining only actual child edges \(x\to q\) satisfying
\[
                       q\le x^{1/2}.                           \tag{1}
\]
All original terminal stops are kept. A nonterminal may acquire no retained children; its actual label is still a node, and such a pruning-created leaf is not called a true terminal. Every retained vertex is a literal vertex of the original tree, with its original multiplicity. Use \(N_t^{1/2}(p)\) for its t-occurrence count and
\(G_A^{1/2}=\{p:\mathcal T_{1/2}(p)\text{ contains a label of }A\}\).

For every retained occurrence of t at depth h, iteration of (1) gives
\[
           \log t\le 2^{-h}\log p,\qquad
           h\le\frac{\log(\log p/\log t)}{\log 2}.              \tag{2}
\]
All labels are at least 5. For \(p\in(X,2X]\), \(L=\log X\), \(H=\log L\), set \(h_X=1+\lfloor H/\log2\rfloor\). For sufficiently large X every vertex of \(\mathcal T_{1/2}(p)\) has depth at most \(h_X\). In particular on this dyad
\[
               G_A^{1/2}\subset G_A^{\le h_X},
       \qquad N_t^{1/2}(p)\le N_t^{\le h_X}(p).                \tag{3}
\]
The left-hand quantities will satisfy the same classical bounds as in R36--37, so the right-hand ones inherit the desired finite-depth result. This is stronger than merely noticing that most eventual paths have small depth: **each counted occurrence** uses a genuine sufficiently short path with the explicit restriction (1).

## 1. Uniform support saturation within the retained tree

For nonempty finite A of actual labels, put \(m=\sum_{t\in A}1/t\), \(Z=\max A\). Fix \(0<\theta<1/2,\sigma>0\) and let \(\beta_\theta=\theta^{\beta_\theta}\) be the unique positive exponent of R36. Define
\[
 V_A=\max\{1,\log(2Z),m^{-\sigma}\}\max\{1,m^{-1/\beta_\theta}\}.
\]
There is the same fixed minimum label \(t_0=t_0(\theta,\sigma)\) (up to constant adjustment) such that, for \(\min A\ge t_0\),
\[
 \boxed{\qquad
 \Pr_{\nu_X}(p\notin G_A^{1/2})
                         \ll_{\theta,\sigma}\min\{1,V_A/L\}.
 \qquad}                                                       \tag{4}
\]
The missing reciprocal tail has the same bound \(\sum_{p\notin G_A^{1/2},\,p>Y}1/p\ll V_A/\log Y\) for \(\log Y\ge C V_A\), and its full reciprocal sum is \(\le\log V_A+O(1)\). Here \(\nu_X\) is the original log-weighted root law on true primes.

We verify all support-recursion inputs of R36 after replacing its full support set by \(G=G_A^{1/2}\). The necessary actual implication is only
\[
  q\in G,\quad q\mid D(p),\quad q\le \sqrt p
                  \quad\Longrightarrow\quad p\in G.           \tag{5}
\]
Indeed a terminal p cannot have such a divisor, because its eligible D(p) is prime and greater than \(\sqrt p\) for \(p\ge5\). At a nonterminal, q is an actual retained child. Concatenate one genuine parent edge with a retained path from q to A: this proves (5). There is no premise about unretained children. Every A label is already in G at depth zero, and every label of G is at least \(\min A\) because descent is strict.

In R36 §1 the tested q's are at most \(X^\theta\) for \(p\in(X,2X]\), so they all satisfy (1). Its classical BV first moment and BT pair upper for the indicator of any real subset of \(G\cap[5,X^\theta]\) are unchanged; by (5) its positive-divisor event implies \(p\in G\). The proof of R36 (9) thus gives exactly
\[
 g(e^u)\ge F_u(\min\{S(\theta u),s_1\}),
 \quad
 S(u)=\sum_{\substack{q\in G\\q\le e^u}}1/q,\quad
 g(X)=X^{-1}\sum_{X<p\le2X}\log p\,{\bf1}_{p\in G},
\]
where \(F_u(x)=x(1-C_\theta x-C/u)\) on the fixed small cap. The seed is \(S(u)\ge m\) whenever \(u\ge\log Z\), because A itself is retained at depth zero, not because a high root already contains A. The anchor \(u_0=C\max\{1,\log(2Z),m^{-\sigma}\}\) ensures exactly the same small-tag BV additive absorption. The capped submass selection is valid since each good label is at least \(\min A\).

The exact dyad integration envelope and the proportional-delay subsolution of R36 §2 depend only on the last displayed scalar inequality and the seed m. The delayed argument is \(\tau(s)=\theta(s-\log2)\), each one-step arithmetic transfer uses (5), and the limit exponent is still \(\beta_\theta=\theta^{\beta_\theta}\). Consequently it reaches \(S(u_1)\ge s_1\) by \(u_1\ll u_0\max(1,m^{-1/\beta_\theta})\ll V_A\), unchanged. No proof of the unpruned support theorem is being invoked to initialize this calculation.

The upper-sieve stage also needs only (5). If \(p\notin G\), no q in \(G\) with \(q\le X^d\) divides \(D(p)\), where d is the fixed sufficiently small upper-sieve exponent of R36 §3 (in particular \(d<1/2\)). Those divisors would be actual retained edges. The same two-class Selberg upper bound yields
\[
            {\cal E}_X{\bf1}_{p\notin G}\ll e^{-S(dL)}.
\]
Its validity does not depend on any other children. The saturation and reciprocal-tail steps of R36 integrate this inequality and the positive \(g\) lower, so they give first a constant good-root mass, then the preliminary miss power, then the same final inverse-log miss (4) and reciprocal tail for this G. These are estimates directly for the pruned tree; tail integration does not insert a path or enlarge a vertex's allowed children.

For singleton \(t\ge t_0\), this gives the same uniform \(O(t^{\sigma+1/\beta_\theta}/L)\) miss. To handle each of the finitely many smaller actual t choose a fixed prime \(q\ge t_0\), \(q>t^2+2\), with \(q\equiv1\bmod6\) and \(q\equiv2\bmod t\), by classical PNT in a fixed unit progression. The neighbor \(D(q)=q-2\) is composite and has the actual factor t, now also satisfying \(t\le\sqrt q\). Thus \(q\in G_{\{t\}}^{1/2}\), and \(G_{\{q\}}^{1/2}\subset G_{\{t\}}^{1/2}\) by concatenating this one retained edge. Applying the proved pruned singleton bound to q handles t uniformly among the finite small set. In this reduction too there is no assumed unknown path.

We therefore recover all classical growing-palette support statements of R36 within the depth \(h_X\): every actual \(t\le L^c\) simultaneously if \(c<\beta_*/(1+\beta_*)\), and a fraction \(1-o(1)\) of the actual dyad \([L^c,2L^c)\) if \(c<\beta_*\), with \(\beta_*=0.6411857445\ldots\). This follows by the same singleton union/Fubini arguments, now with (3)--(4).

## 2. Literal multiplicity amplification within the retained tree

The exact count replacement used here is \(N_t=N_t^{1/2}\) throughout R37. For any nonterminal p and any collection B of its distinct actual prime child labels all satisfying (1), disjoint child **occurrences in the rooted tree** give the true inequality
\[
             N_t^{1/2}(p)\ge
                         \sum_{q\in B}N_t^{1/2}(q).            \tag{6}
\]
Repeated child factors may give additional copies but are not needed. This inequality is also valid with total literal occurrence count of A. It concerns distinct child subtrees as parts of the literal factor tree, not disjoint underlying numerical prime labels and not independent random subtrees.

Every arithmetic child test in R37 satisfies (1):
- In its initial BV first/second moment argument \(B\subset[e^{L^\alpha},X^{1/5}]\); these are actual retained children whenever they divide D(p). The seed mass is now that of the same actual labels whose **pruned** tree contains t, using (4) and its reciprocal tail just proved. Consequently its initial \(\gg H\) count lower follows from (6) within the pruned tree.
- Its auxiliary thinning upper bound is for arbitrary actual B contained in \([5,X^d]\), and remains valid independent of the tree conditions defining B. Both the proportional-height induction and final wide-band upgrade restrict q to this same small cutoff. A divisor q in such a B is a true nonterminal child satisfying (1).
- In the constant-probability initialization of that induction, \(U_t=C_{\eta,a}t^a\) for \(a>1/\beta_*\) can now be chosen using (4) for the **pruned** singleton, so for every root logarithm \(u\ge U_t\) its probability of \(N_t^{1/2}\ge1\) is at least \(1-\eta\). There is no appeal to the unpruned event or its unknown depth. As in R37 this initializes the short base interval up to \(2U_t/\lambda\), where the inductive count threshold is at most one.

For clarity, the genuine induction chooses fixed small \(\lambda<d\), \(\kappa>0\) with \(2\lambda^\kappa\ge1\), and a small constant \(c_0\). At root log-height u it uses actual q's in \([e^{\lambda u},e^{d u}]\) whose pruned count \(N_t^{1/2}(q)\) is at least \(c_0(\lambda u/U_t)^\kappa\). Each such q is on a smaller dyad already controlled. The constant-success inductive bound makes the harmonic mass of their real set at least \((1-C\eta)\log(d/\lambda)-O(1)\), exactly as in R37 (8). The classical upper sieve with an auxiliary random test subset, R37 (5), bounds the probability of fewer than two true such divisors by \(\eta\) for sufficiently small fixed \(\lambda\). By (6), two of them give a literal count at least \(2c_0(\lambda u/U_t)^\kappa\ge c_0(u/U_t)^\kappa\). Thus it proves uniformly
\[
  \Pr_{\nu_{e^u}}\big(N_t^{1/2}(p)\ge c_0(u/U_t)^\kappa\big)
                           \ge1-\eta\qquad(u\ge U_t).
\]
All induction uses a fixed real set of good labels determined by their own pruned subtrees. The auxiliary thinning randomizes only the sieving test, never the subtree or leaf law.

Finally choose any fixed \(0<c<\beta_*\), \(0<\delta<1-c/\beta_*\), then \(a>1/\beta_*\) sufficiently close and \(\alpha\) with \(ac<\alpha<1-\delta\). Take \(\eta\) small enough that the R37 wide-band mass coefficient exceeds \(\delta\). The actual good labels q in the wide retained band \([e^{L^\alpha},X^d]\) have pruned count at least \(c_0(L^\alpha/U_t)^\kappa\) and harmonic mass at least \((1-C\eta)(1-\alpha)H-O(1)\). The same upper bound for too few actual small divisors gives \(\gg H\) such children except on root probability \(O(L^{-\delta})\). Their actual disjoint literal subtree occurrences concatenate one retained edge each, giving by (6)
\[
 \boxed{\quad
   \Pr_{\nu_X}\big(N_t^{1/2}(p)<C_1 H L^\zeta\big)
                   \ll_{c,\delta} L^{-\delta},
   \qquad \zeta=\kappa(\alpha-ac)>0,\quad
                              5\le t\le 2L^c\text{ true}.
 \quad}                                                        \tag{7}
\]
This is exactly the positive-power multiplicity of R37, but with every counted occurrence in the halving-pruned tree. In particular
\[
            N_t^{\le h_X}(p)\ge N_t^{1/2}(p)
                            \gg H L^\zeta                     \tag{8}
\]
on the same true good-root set, by the deterministic depth bound (2). A universal depth budget \(C\log\log X\), e.g. fixed \(C=2\) for all sufficiently large X, suffices.

The all-label and most-label versions of R37 now follow from (7) by the same union bound if \(c<\beta_* /(1+\beta_*)\) (choose \(\delta>c\)), or Fubini and Markov for a dyad of labels at any \(c<\beta_*\). The lower is also stronger than any fixed \((\log\log X)^j\) within that same finite-depth budget. For an actual cohort A the same count addition and initialization use \(N_A^{1/2}=\sum_{t\in A}N_t^{1/2}\) and \(U_A=C V_A\), so the R37 cohort extension also inherits (3). No new lower for the mass of a high terminal cohort is assumed.

## 3. Distinction from earlier generation estimates

R02 PRIME-RELATION-HEIGHT-WITNESSES.md (50) concerns fixed existing coordinates and fixed multiplicity, with the whole recursive tree. The unconditional high-generation statement of R02 UNCONDITIONAL-HIGH-GENERATIONS.md instead controls distinct high-place labels and nearly conserved log mass in the first \(O(H/\log H)\) generations. Neither is a lower on many repeated literal occurrences of a specified **moving lower label** within the explicit \(O(H)\) real-depth budget above. The present gain is precisely this combination of uniform moving-label multiplicity with an actual restricted-path certificate (1)--(2). It follows because all of the classical support and multiplicity transfers already used only small genuine children; no part requires a new estimate of the unpruned path length.

As in the earlier results, the full tree can contain many low internal labels within these short retained paths even if all eventual true terminals belong to a finite fixed set. This finite-depth guarantee does not contradict that possibility or supply an undiscovered terminal prime.
