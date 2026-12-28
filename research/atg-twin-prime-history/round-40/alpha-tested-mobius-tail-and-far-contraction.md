# R40: tested reduced-modulus tails and the actual alpha far contraction

We keep the actual R39 weighted physical columns, not independent models for their phase values. The arithmetic input in §§1–3 is **Dirichlet GRH**, in its previously proved, fixed-polynomial-rough R31/R33 log-sharp Mellin–Bessel version. The R39 near-column bounds themselves need no GRH. None of the conclusions below gives the missing full high-conductor projection. The new tested bound concerns reduced moduli inside each primitive Möbius kernel (including a single retained top block), rather than deleting primitive conductors alone.

Use $UV\asymp x, L=\log x, S=x^\epsilon, q=2ed\asymp U/(S L^{O(1)})$ in the strict physical range from previous rounds; all $q$ are R-smooth for the ambient $R=x^\sigma$-rough rows. The genuine $n\asymp V$ are prime above $R$. Use the same logarithmic divisor trim as R39, so each nonempty $q$ has $\tau(q)\le L^C$, and the same weighted actual DFT interpolation
\[
 \widetilde g_c(m)=\sum_{\ell<N_c}\widetilde b_{c,\ell}e(\ell m/(qN_c)),
 \qquad \sum_\ell|\widetilde b_{c,\ell}|^2\ll(U/S)L^C.                 \tag{1}
\]
Here $c=(d,e,n)$; $N_c=U/q+O(1)$ is the grid length, not nonzero support. At each $d,e$ there are at most two lengths, and the phase origin is included in the coefficients. All actual branch, parity, factor-slot and cutoff weights remain in these coefficients. The normalization is $T_*=UVH_QH_P^2/L^{2k}$, with $k=2,3$ and the actual fixed logarithmic factors from R37. The tested energy target is $U T_* L^{-1-2J}$.

Write $\alpha=I_\gamma-c_C I_\sigma$, $I_t=1_{P^->x^t}$, on the actual cells and dyad, as in R31. We use $\|\alpha\|^2\ll U/L,\ |\alpha_m|\le1$. For every actual R-smooth modulus of polynomial size and the phase grid of (1), R31 and R33 give
\[
 \begin{split}
 A_{\chi,\ell}&=\sum_{m\in I}\overline{\alpha_m}\chi(m)e(\ell m/(qN)),\\
 \sum_{\ell<N}|A_{\chi,\ell}|^2&\ll US L^C\quad(\chi\ne1),\\
 \sum_{\ell<N}|A_{1,\ell}|^2&\ll_A US L^C+U^2L^{-A}.                 \tag{2}
 \end{split}
\]
The $L^C$ absorbs the fixed grid log factors. Each lower cell precision is selected after the desired $A$; the nonprincipal log exponent is independent of that precision by the bounded variation argument in R31. The last estimate uses the high-height damping, not a purported uniform arbitrary-log principal estimate at every frequency.

## 1. Direct testing of the small reduced-modulus pieces

For each retained primitive conductor $f\mid q$, its exact R39 kernel has Möbius terms indexed by $r=f/t, t\mid f$. On genuine units the type constant restricted to $r$ is always the original $c_{e,d}$ modulo $r$: it is $1$ off $d$, $-2$ on the $d$-part. Thus all such terms at a given reduced divisor $r\mid q$ impose exactly the same unit class $m\equiv a_n=c_{e,d}n^{-1}\pmod r$, independent of which containing $f$ was used. Select any collection of primitive conductors separately at each actual column, and any collection of their Möbius terms having $r\le T$. The resulting tested column value has the form
\[
 \overline{y_{\le T,c}}=\sum_{r\mid q,\ r\le T} h_{c,r}\frac{\varphi(r)}{\varphi(q)}
      \sum_{m\equiv a_n\ (r)}\overline{\alpha_m}\widetilde g_c(m),
 \qquad |h_{c,r}|\le\tau(q).                                            \tag{3}
\]
Here the bar on the tested column value uses the standard conjugate-first Hermitian product, so the unbarred value is the corresponding term of $W_R^*\alpha$. The coefficient $h_{c,r}$ is the true sum of the selected signs $\mu(f/r)$, with a possible zero value, not an assumed multiplicative weight. The assertion also holds when the selectors depend on the actual $n$. One may extend the algebraic form to arbitrary bounded $h_{c,r}$ of the indicated size.

The crucial estimate uses an average over $n$ **before** paying a reduced modulus. Fix $q,d,e,r$ and one of the two grid lengths $N$. For each $n$ the vector of AP phase sums for $\alpha$, without its column-dependent DFT coefficients, is
\[
 P_{a_n,\ell}=\frac{A_{1,\ell}}{\varphi(r)}+
        P^\circ_{a_n,\ell},\qquad
 P^\circ_{a,\ell}=\frac1{\varphi(r)}
       \sum_{\chi\bmod r,\ \chi\ne1}\overline\chi(a)A_{\chi,\ell}.
\]
Every supported $m,n$ is a unit on $r$, so this is exact. As $n$ runs in its fixed dyad, the residue $a_n$ occurs at most (O(1+V/r)) times, even before its prime and true-column restrictions. Complete unit-class Parseval and (2) imply
\[
 \sum_n\sum_{\ell<N}|P^\circ_{a_n,\ell}|^2
 \ll\frac{1+V/r}{\varphi(r)}\sum_{\chi\ne1}\sum_{\ell<N}|A_{\chi,\ell}|^2
 \ll (1+V/r)USL^C.                                                     \tag{4}
\]
The principal component should instead be summed separately as $O(V)$ identical values; its squared grid sum is at most $O(V)(US L^C+U^2L^{-A})/\varphi(r)^2$. This separate principal budget avoids a spurious large $r/V$ loss when $r>V$.

Apply Cauchy over the actual interpolation indices by (1), and then over the selected divisors $r\mid q$ in (3), only log many. For each reduced $r$, the nonprincipal contribution at one $d,e$, after summing the true $n$ labels, is
\[
 \ll L^C\frac US\frac{\varphi(r)^2}{\varphi(q)^2}
             (1+V/r) US
 \ll S^2(r^2+Vr)L^C.                                                      \tag{5}
\]
The corresponding principal contribution is
\[
 \ll L^C\frac US\frac{V(US+U^2L^{-A})}{\varphi(q)^2}
 \ll VS^2L^C+VUS L^{-A+C}.                                                 \tag{6}
\]
All selections in (3) are permitted, since their multiplicity and absorption into the Cauchy bound cost only the fixed log power. For each $d,e$ use at most $\tau(q)$ reduced values and two grid lengths. Summing the (O(U/S)) actual $d,e$ pairs (up to fixed log factors), and increasing the independent principal precision, gives the new bound
\[
 \boxed{\sum_c|y_{\le T,c}|^2
   \ll_A L^C\{US(T^2+VT)+UVS\}+U^2V L^{-A}.}                          \tag{7}
\]
In particular for any required fixed $J>0$, take
\[
                 T=\frac{\sqrt{UV/S}}{L^{B}},                            \tag{8}
\]
with $B$ sufficiently large after all fixed exponents and $J$. Then (7) is (O_J(UT_*L^{-1-2J})). Indeed the nonprincipal ratio to $U^2V$ is $ST^2/(UV)+ST/U$; the first is $L^{-2B}$, and the second is $\sqrt{VS/U}L^{-B}$, power-small in the actual unbalanced range. The remaining (UVS/(U^2V)=S/U) is also power-small. No pointwise cancellation of a short AP of length $U/r$ beyond the classical square-root range was used. The gain from $\sqrt{U/S}$ to $\sqrt{UV/S}$ comes from the injectivity (up to (1+V/r)) of the actual inverse class labels and the complete-character energy, not from replacing the true sparse $n$ sample by an equidistributed one.

This can be used to delete the indicated terms of the top block itself, or of arbitrary retained high primitive-conductor subsets, **in the outer tested column values** $y=\widetilde W_{\cal R}^*\alpha$. It is not an operator bound for their matrices. In particular it differs from deleting all primitive conductors $f\le T$: even inside $f>T$, it deletes terms with $f/t\le T$. It is another proof of the tested low-frequency budget in this form, not a larger primitive-conductor cutoff than R37. If the retained primitive set is exactly all $f>T$, then for $r>T$ the sum over containing $f$ gives $\sum_{r\mid f\mid q}\mu(f/r)=1_{r=q}$; in this special case the tested high Möbius reduction simply returns the actual full AP term up to the already small tested errors. One must not interpret it as independent information about that AP.

For larger $T$ the bound (5) is still useful for selected reduced divisors: replacing its maximum by the actual sum of $r^2+Vr$ over the selected pairs $d,e,r$ gives a sufficient smallness condition. If a single large $r>V$ is fixed, there are (O(U/(Sr))) actual multiples $q$ in the dyad, up to log factors, and at most $\tau(q)$ decompositions $q=2ed$. Thus the nonprincipal cost summed over these actual columns is (O(USrL^C)). A family of such $r$'s with $\sum r\ll UV/(SL^B)$ is jointly small in tested energy at the natural scale, with a fixed log margin and the corresponding separate principal bound (6). This selected-family assertion is not a bound for all the remaining reduced divisors.

## 2. The real proxy has dense high-conductor phase energy

There is a useful opposite check that involves the true prime/rough functions, rather than an arbitrary adversarial vector. In the intended compact range with fixed $0<\sigma<\gamma, w=\log U/L>\gamma$ separated from the endpoint, the genuine $I_\gamma$ includes every prime of the $m$-dyad. The difference $I_\sigma-I_\gamma$ includes every product $ab$ of two primes with $x^{a_0}<a\le x^{b_0}$, where $\sigma<a_0<b_0<\min(\gamma,w/2)$, and $ab$ in the cell. We assume the intended lower/middle proxy range $w\ge 2/3,\ \gamma\le1/3$ (or just $w/2>\sigma$). The primes $b$ are then above $x^\sigma$, and the two roles are distinct. The prime number theorem on the actual fixed-log-width cells and on their quotient intervals, uniformly by the available GRH prime-count bound, gives respectively $\gg |C|/L$ primes and $\gg |C|/L$ such semiprimes; for the latter sum the prime $a$-reciprocal over the displayed fixed-power band, a positive constant. The actual rough upper count on each cell is (O(|C|/L)) by the one-dimensional sieve (or R31's fixed-rough count). The constants depend on the fixed exponents, not $x$. Hence for these full exact-ratio cells, both counts occupy fixed positive proportions of $I_\sigma$; each true cell ratio is separated from 0 and 1. By exact ratio normalization the variance on a full cell is
\[
 \sum_{m\in C}|\alpha_m|^2
       =|I_\sigma\cap C|c_C(1-c_C)\asymp |C|/L.
\]
At most two truncated end cells do not change the full-dyad lower bound; they have (o(U)) length. Thus
\[
                              \|\alpha\|^2\asymp U/L.                    \tag{9}
\]

Return to any actual R-smooth $q$ of the given size, and either actual interpolation length $N$. The exact complete unit-character and length-$N$ phase Parseval is
\[
 \sum_{\chi\bmod q}\sum_{\ell<N}|A_{\chi,\ell}|^2
   =\varphi(q)N\{\|\alpha\|^2+O(q+1)\}
   =(1+o(1))\varphi(q)N\|\alpha\|^2.                                   \tag{10}
\]
To check the error explicitly, complete character orthogonality pairs $m,m'$ in the same unit class mod $q$. Phase orthogonality then requires $m'-m$ a multiple of $qN$. If $N$ is the maximal AP length, only the diagonal is possible. In the other grid length the only additional pairs are at difference $\pm qN$, between the two dyad ends, with (O(q+1)) choices in total. Their weights are bounded by one. This error is (o(U/L)) because the physical slack is a positive power $S=x^\epsilon$; the conclusion also holds with enough fixed logarithmic slack. Formula (10) is a lower as well as upper identity for the actual modes.

The number of characters of $q$ whose primitive conductor $f\le T$ is at most $\tau(q)T$. By (2) their nonprincipal squared energy is $\ll T U S L^C$; the principal energy is $\ll USL^C+U^2L^{-A}$. For $T$ in (8), $T/q\ll\sqrt{VS/U}L^C$ is power-small. Comparing with (9)–(10) shows that, on every such actual $q$,
\[
 \boxed{\sum_{\chi\bmod q\ :\ \operatorname{cond}(\chi)>T}
             \sum_{\ell<N}|A_{\chi,\ell}|^2
       =(1+o(1))\varphi(q)N\|\alpha\|^2 .}                            \tag{11}
\]
So almost all the true uncontracted character-phase energy is in the very high modes. This does **not** imply large tested energy after actual column contraction; the coefficient maps may cancel or miss it. It rules out obtaining the required comparison merely by deducing that the actual proxy itself has negligible high-mode squared mass.

There is also a top-only instance. With $q=2f$, $f=ed$ odd, if an actual modulus satisfies $\sum_{p\mid f}1/(p-1)\le L^{-B_1}$ for a sufficiently large fixed $B_1$, the proportion of all its characters with conductor a proper divisor of $f$ is at most that sum. This follows by the union of the conditions of induction from $f/p$; its fraction is $\varphi(f/p)/\varphi(f)\le1/(p-1)$, including prime powers. Use (2) and (10) as above to get (11) with *exact* conductor $f$ on the left. This is a conditional statement on each such actual modulus, not a claim that all actual $d,e$ satisfy the additional size restriction or that this subfamily carries the weighted main mass.

## 3. A literal far contraction for the true tested energy

Here use the expanded columns of R39 and its duplication map $C_0$ (not the cell letter in the proxy). Let $W_R=Z C_0$ denote the physical retained high matrix, $G=W_R^*W_R$, and $G=N+K$ its near/far decomposition from R39. Thus $\|N\|\ll T_*x^{-c}$ with a power margin. Work with a residual for which $\|G\|\ll T_*L^{C_1}$. This latter bound holds from the true R37 Schur normalization plus the operator-small intermediate removals and the polylogarithmic low-conductor operator bound established in the weighted R37 tensor note; test-only deletion by itself would not imply it. If the exact separately class-compressed signed form is being used, the already proved class-mean/diagonal corrections must still be applied at its prescribed stage.

Define $y=W_R^*\alpha$, $E=\|y\|^2$. The Cauchy inequality with the actual vector, not an arbitrary column test, gives
\[
 E^2=|\langle\alpha,W_R y\rangle|^2
     \le\|\alpha\|^2\langle y,Gy\rangle
     \ll (U/L)\big(T_*x^{-c}E+\langle y,Ky\rangle\big).                \tag{12}
\]
All real quantities are interpreted as Hermitian forms; the upper bound on the near part is signed-safe. In particular, if $E$ is not already negligible, it forces a positive far quadratic on this very vector. A sufficient condition for the desired $E\ll UT_* L^{-1-2J}$ is either
\[
 \langle y,Ky\rangle\ll T_*L^{-2J}E
 \quad\text{or}\quad
 \langle y,Ky\rangle\ll UT_*^2L^{-1-4J},                                \tag{13}
\]
with the first relation needed only when the target energy has not already been secured. The second follows by the quadratic inequality (12), with its power-small near term. Neither relation is asserted.

One can replace the two **outer** coefficients $y_c$ in the quadratic of (13) by $y_{>T,c}=y_c-y_{\le T,c}$ from §1, taking $B,A$ after the required log accuracy. Indeed $\|K\|\le\|G\|+\|N\|\ll T_*L^{C_1}$ and $\|y\|\ll (UT_*L^{C_1-1})^{1/2}$; Cauchy and (7) show that this replacement costs $O(UT_*^2L^{-A_1})$ for any fixed $A_1$. For this purpose use the absolute second target in (13). Exact duplication of components across the same physical column costs only its log divisor count $R39$. This argument does NOT remove reduced moduli in the **middle** kernel $K$, since there the vector being tested is $y$, not $\alpha$.

Substitution of the full, exact R39 (14) into the remaining far contraction gives, with indices $i=(c,b),j=(c',b')$ ranging over expanded kept components, $\widehat y=C_0y_{>T}$,
\[
 \boxed{
  \sum_{i,j\;\mathrm{far}}
   \frac{\overline{\widehat y_i}\widehat y_j}{\varphi(q_i)\varphi(q_j)}
     \sum_{t\mid f_i,\ t'\mid f_j}
         \mu(t)\mu(t')\varphi(f_i/t)\varphi(f_j/t')
          \Delta_{f_i/t,f_j/t'} .}                                       \tag{14}
\]
Here every $\Delta$ is R39's actual weighted rough CRT discrepancy, including its actual common class and the product of the two DFT extensions, with zero in the incompatible case. Each outer $\widehat y_i$ is now an actual sum of the type (3) over $r>T$. This preserves the real proxy input and the actual same-row weights. It is a three-row correlation: expanding the outer two $y$'s gives two signed rough tests on the two row variables, joined through the common middle row of the exact far discrepancy. It is not the unweighted prime-pair correlation for a predetermined shift.

## 4. Classical distribution inputs and the remaining height

Individual GRH AP bounds for the true $\alpha$ follow from (2) at zero phase or the R31 estimates, with an error $O(\sqrt U L^C)$ for a nonprincipal remainder, while the unweighted AP scale is $O(U/r)$. That direct relative estimate applies below $\sqrt U$ with a log margin. Our sum over actual $n$ raises the tested reduced-modulus deletion to (8) without any new prime-distribution assumption. However $T/\sqrt U=\sqrt{V/S}/L^B$ is power-large in the intended range. The remaining outer $r>T$ and the full common CRT modulus $[r,r']$ of the middle term are different objects; no new individual square-root AP asymptotic follows for either. For far pairs of large reduced divisors with $\gcd(r,r')\ll\min(r,r')$, the middle modulus can exceed $U$, so the exact sum has at most one row; replacing it by a complete-period mean is invalid.

For comparison with beyond-square-root results, [Maynard III, arXiv:2006.08250v1, Theorems 1.1–1.3](https://arxiv.org/pdf/2006.08250) treats specified factorizations near level $U^{1/2+\delta}$, including a weak uniformly moving-residue estimate and stronger restricted-residue or minorant estimates. [Lichtman, arXiv:2309.08522v1, Theorem 1.7](https://arxiv.org/pdf/2309.08522) gives a signed prime AP comparison with triply well-factorable weights at exponents $66/107$ for small residue and $153/256$ in the larger residue range. These are the stated hypotheses, not a claim that no stronger result is possible. The present $q\asymp U/S$ is near $U$ for the deliberately small polynomial slack; the far lcm can be still larger. Moreover the actual inverse class varies with $n$ and several moduli, and the coefficients $\widehat y_i$ themselves depend on the true rough tests and full factor histories. None of the indicated theorems supplies triply well-factorable weights or a fixed residue for (14), and none controls its actual two outer rough tests. Even an ordinary pair asymptotic at a fixed shift would not directly estimate this three-row, jointly masked expression. A valid new transfer would have to keep the original coefficient dependence and achieve a saving after the signed contraction rather than assume that short AP factor histories are independent.

The new positive results are the genuine test-specific reduced-divisor deletion (7)–(8), including selected large-divisor families, and the exact high-mode energy determination (9)–(11) for the real proxy. Equation (14) is the remaining literal contracted arithmetic comparison after the tested deletion; (12)–(13) quantify its needed scale. No bound proving (13), no complete fixed-power shifted comparison, and no twin-prime infinitude theorem is established.
