# R71 lead: genuine height-capped joint state flow at polynomial modulus

This is a positive two-tag result on actual parents. It combines R70's dense reduced classes with the all-class *good-set* estimate of R71 arithmetic, explicitly retaining its forced-factor correction. It does not impose that the residual is prime, or that the parent is terminal. In particular, this is not the unproved near-full relative extraction of R70 routing.

Fix one of the R55 nondegenerate slope-zero history observables \(G\) used in R67–R70, and its positive cost slope \(b\). Write \(v=\log X\), \(L_k(v)=\log^{(k)}v\). Take a fixed \(k\ge2\). There are fixed positive \(\beta,\kappa,c,C,c_1,C_1\), with \(\beta<1/2\) and \(\kappa\) sufficiently small, for which the following assertions hold uniformly at sufficiently large \(X\).

Let \(M\le X^\kappa\) be any six-unit modulus, \(r,s\) any two reduced residues modulo \(M\), and \(e=\pm1\). Put \(g=(r-2e,M)\). There is a common actual prime cohort \(p\sim X\), \(p\equiv e\bmod6\), \(p\equiv r\bmod M\), each of whose real nonterminal factorizations of \(D(p)\) contains a pair of distinct actual child primes \(q_1,q_2\) in the dyad
\[
 Y<q_i\le2Y,\qquad Y=X^{\beta/2},
 \qquad q_1q_2\equiv s\bmod M ,
\]
and for which the following lower bounds and bracket hold:
\[
\begin{split}
 -C_1 v/L_k(v)&\le G(p)-G(g)\le -c_1 v/L_k(v),\\
 \#\{p\}&\gg X\,(v\varphi(M)^2)^{-1}
                      \exp(-C v/L_k(v)),\\
 \sum_p p^{-1}e^{-G(p)/b}
      &\gg \varphi(M)^{-2}e^{-G(g)/b}
                      \exp(c v/L_k(v)).
\tag{1}
\end{split}
\]
Both bounds are on the same bracket and source support. The factor \(e^{-G(g)/b}\) cannot in general be removed: for example, a prescribed residue may force a large power of a costly terminal into the cofactor. This is a conditional low-history assertion after subtracting the exact forced cost, not a uniform uncompensated lower across all polynomial-size classes.

## Proof

Choose \(\beta<\theta<1/2\) with fixed margin, \(\theta\) as in the base progression moment estimates. R71 arithmetic supplies a sufficiently small constant \(\kappa_0>0\) for that \(\theta\), for the following *good-set* theorem: when \(d\le X^\theta\), \(d/\varphi(d)\) bounded, \((M,d)=1\), \(M\le X^{\kappa_0}\), and \(r\) reduced, at least a fixed positive proportion of the true parents in \(p\equiv e\bmod6,\ p\equiv2e\bmod d,\ p\equiv r\bmod M\) have
\[
 |G((p-2e)/d)-G((r-2e,M))|\ll \sqrt v\,(\log v)^{C_2}.
\tag{2}
\]
We use only this good-set conclusion, not a full conditional moment theorem on these classes. Fix \(0<\kappa<\min(\kappa_0,\beta/8, (1/2-\theta)/2)\). In particular \(M\le Y^{1/4}\).

Apply R70's polynomial-modulus dense-class theorem at \(Y\), in one fixed child sign, with parameter \(j=k-1\) and \(\kappa_{\rm child}=1/4\). It produces good classes \(B\subset J=(\mathbb Z/M\mathbb Z)^\times\) with \(|B|\ge(1-o(1))|J|\) and a common genuine negative-history bracket
\[
 -C_3 u/L_k(u)\le G(q)\le -c_3 u/L_k(u),\qquad u=\log Y=\beta v/2 .
\]
For each such class, on the actual child cohort the two positive masses \(\sum q^{-1}\) and \(\sum q^{-1}e^{-G(q)/b}\) have lower bounds
\[
 T_0=|J|^{-1}e^{-C_4 u/L_k(u)},\qquad
 T_1=|J|^{-1}e^{c_4 u/L_k(u)}
\tag{3}
\]
respectively, after a harmless adjustment of constants. All child primes exceed \(M\). The maximal individual mass of either weight on the bracket is \(Y^{-1+o(1)}\).

For each \(i=0,1\) separately, trim the mass proportionally within each good class to exactly \(T_i\), using zero on bad classes. These are dominated auxiliary weights on real child labels; no equality of the two trimming factors is needed. For each target product residue \(s\), there are at least \((1-o(1))|J|\) pairs of good residues \((a,sa^{-1})\). Consequently the sum of ordered products of auxiliary weights is at least \((1-o(1))|J|T_i^2\). The repeated-label contribution is at most \(|J|T_iY^{-1+o(1)}=o(|J|T_i^2)\) since \(|J|\le Y^{1/4}\). Divide by two; the desired set \(\mathcal D_s\) of **all** distinct two-child products of the good-class bracket in residue \(s\) satisfies
\[
 \sum_{d\in\mathcal D_s}d^{-1}\ge |J|^{-1}e^{-C_5 v/L_k(v)},\qquad
 \sum_{d\in\mathcal D_s}d^{-1}e^{-G(d)/b}\ge |J|^{-1}e^{c_5 v/L_k(v)} .
\tag{4}
\]
Here \(L_k(u)\asymp L_k(v)\); \(u\) is a fixed positive multiple of \(v\). The two bounds concern the same \(\mathcal D_s\), regardless of the separate dominated auxiliary constructions. Also \(d\asymp X^\beta<X^\theta\), \((d,M)=1\), \(d/\varphi(d)=1+o(1)\), and \(G(d)=G(q_1)+G(q_2)\) is negative in the asserted scale.

For each actual \(d\), GRH counts the genuine reduced parent class modulo \(6dM\) with main term \(X/(2v\varphi(d)\varphi(M))\); the strict fixed exponent margin on that modulus holds by construction. Keep the positive fraction with (2). Thus each parent counted is nonterminal with the literal two selected children, and the exact nonterminal recurrence, with its stated bounded local shift error, gives
\[
 G(p)-G(g)=G(d)+O(\sqrt v(\log v)^{C_2}+1).
\]
The error is negligible compared with \(v/L_k(v)\). The corresponding actual critical weight has lower bound \( (2X)^{-1}e^{-G(d)/b}e^{-G(g)/b}\exp(-O(\sqrt v(\log v)^{C_2}))\).

On a fixed actual physical parent row, there are at most \(O_\beta(1)\) possible tagged pair products: each selected prime has height \(Y=X^{\beta/2}\), whereas the full product of all children including occurrences is \(D(p)\asymp X\). Summing positive parent incidences, using (4), and dividing by this bounded multiplicity proves all assertions in (1), including on the same cohort. All bounds apply to each chosen \(r,s,M\) individually; different \(s\) cohorts may overlap and are not claimed to partition the parents.

In signed coordinates with unit parent state \(ep\) and both chosen children in one common sign, the signed product of the two children is their positive product \(d\). Thus fixing these two states also fixes the actual signed residual product modulo \(M\) from \(U_p=2-\prod U_{\rm child}\). This does not put additional primality or internal genealogy restrictions on that residual.

For any subpower modulus with \(\log M=o(v/L_k(v))\), the uniform log-bound on \(G\) gives \(|G(g)|=o(v/L_k(v))\). In that regime (1) supplies absolute critical mass \(\exp(c'v/L_k(v))\) in every pair of prescribed states, uniformly even for many moduli far larger than log powers. The result is a fixed-stage true height-constrained positive state flow (as opposed to unconditioned Euler law). At full polynomial moduli the explicit reciprocal and forced-cost factors remain, and we do not infer absolute divergence in a moving state.

The proof depends on the genuine R67 source, R68/R70 fixed moments, published Dirichlet GRH, and the precise R71 arithmetic good-set theorem. It leaves untouched the near-full product level (> square root), restriction of all actual siblings, and the actual twin-terminal supply.

