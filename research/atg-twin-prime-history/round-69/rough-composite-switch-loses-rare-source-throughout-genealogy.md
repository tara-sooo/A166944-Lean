# R69: a rough-composite switch loses the specified rare source throughout its actual genealogy

R68 constructs a genuine near-full product \(n=dr\), where \(r\) is a true prime with ordinary centered cost and \(d\) is a product of actual low-history prime labels, such that \(N=n+2\equiv1\pmod6\) is fixed-power rough. The remaining positive prime birth is not a logical consequence of roughness. One possible workaround would be a relative Chen/switching result supplying \(N=P_2\), followed by the actual genealogies of its prime factors. This note proves a quantitative obstacle to that particular transfer: in a population of R68's size, a rough **composite** \(N\) almost always loses essentially all the **specified** labels from \(d\), even when its entire genuine descendant forest is inspected. This is not a bound on the cost of unrelated labels and does not exclude a different positive construction.

## 1. The deterministic first-step obstruction for a genuine semiprime

For a true prime \(p>3\), put \(e(p)=1\) or \(-1\) according as \(p\equiv1\) or \(-1\pmod6\), and \(D(p)=p-2e(p)\). A twin terminal stops, while a nonterminal has as children every prime factor of \(D(p)\), with multiplicity. If \(N\) is itself a true prime with \(N\equiv1\pmod6\), then \(D(N)=dr\); the complete actual prime-factor list of \(d\) is present at the first step.

Instead suppose \(N=ab\equiv1\pmod6\) with true primes \(5\le a\le b\). They have the same sign \(\sigma=e(a)=e(b)\). Let \(d\) be the squarefree R68 product dividing \(N-2\), and set

\[
                 g=\gcd(d,D(a)D(b)).
\]

For each \(q\mid g\), we have \(ab\equiv2\bmod q\), and either \(a\equiv2\sigma\bmod q\) or \(b\equiv2\sigma\bmod q\). In the first case \(b\equiv\sigma\bmod q\); in the second case \(a\equiv\sigma\bmod q\). Thus

\[
        g\mid(a-\sigma)(a-2\sigma),\qquad
        g\mid a+b-3\sigma .
\]

The second integer is positive. In fact \(g=\gcd(d,a+b-3\sigma)\), since together with \(ab\equiv2\bmod q\), the sum congruence gives the two roots \(\sigma,2\sigma\) of the corresponding quadratic modulo \(q\). Squarefreeness of \(d\) gives the displayed integer gcd identity. In particular

\[
              g\ll\min(a^2,N/a)\ll N^{2/3}.                     \tag{1}
\]

If \(a=b\), no such \(q\ge5\) exists, so \(g=1\). At terminal \(a\) or \(b\), our actual forest stops rather than expanding \(D(a)\) or \(D(b)\), and the bound for actual first-child labels only gets stronger. The two large factors themselves cannot be tags in the R68 subpower band when \(N\) is fixed-power rough.

R68 has \(\log d\ge(1-3\eta)L\). Therefore even a genuine semiprime stop can lose at least \((1/3-3\eta)L-O(1)\) of the specified label log-height at the first generation when \(\eta<1/9\). But a deterministic first-generation estimate alone would leave open complete recovery much farther down the actual genealogies. The next theorem deals with **all depths** at the required cohort size.

## 2. A complete-tree budget and an unconditional counting estimate

Put \(L=\log X,\ H=\log L,\ u=H^2\), and fix \(0<b<1/2\) and a constant \(C_0>1\). Let the actual source label band be contained in

\[
                  \mathcal Q_X=\{q\ {\rm prime}: e^u\le q\le e^{C_0u}\}.
\]

This includes the band of R68. For a true prime \(a\ge5\), let \(\mathcal T(a)\) be the set of distinct labels in its **complete actual terminal-stopped factor genealogy**, including its root. If a label occurs more than once, it is included just once in this set. For an integer \(N\equiv1\bmod6\), \(X<N\le2X\), which is composite and \(X^b\)-rough, write its actual factorization, with repetitions, as

\[
                  N=a_1\cdots a_k,\qquad a_i\ge X^b,\quad k\ge2.
\]

Define the larger shared-label product

\[
 R_X(N)=\prod_{\substack{q\in\mathcal Q_X,\ q\mid N-2\\
                        q\in\bigcup_{i=1}^k\mathcal T(a_i)}}q .
\]

It is squarefree and divides \(N-2\). The actual R68 specified product shared with the forest is bounded by this larger, source-independent product.

**Complete-tree budget.** Use the positive potential \(w(p)=\log p-1/2\). At every genuine nonterminal \(p\), the eligible \(D(p)\) is composite, has at least two prime factors counting multiplicity, all at least five, and all strictly smaller than \(p\). If it has \(m\) literal children, then

\[
 \sum_{\rm children} w(q)
   =\log D(p)-m/2
   \le\log p+\log(1+2/p)-1
   < w(p).
\]

Every branch terminates by strict prime decrease. Recursing the potential inequality on its finite tree shows that total leaf potential is at most \(w(a)\). Each leaf has potential at least \(\log5-1/2>0\). Since every internal vertex has at least two literal children, the internal vertex count is at most the leaf count minus one. Hence the total number of literal vertices, and a fortiori the number of distinct labels, is \(O(\log a)\), with an absolute constant. This is a bound on the entire tree, not a fixed-depth or a random-lineage estimate. In particular \(|\mathcal T(a_i)|\le C_1L\) uniformly in the range under consideration.

**Counting theorem.** The following argument in fact applies to every \(N\equiv1\bmod6\) admitting an integer factorization \(N=AB\) with both \(A,B\ge X^b\), not only fixed-power rough composites. Define \(R_X(N)\) by its genuine prime-factor forests as before, and put
\[
                       \tau=\min(h/2,bL/2).
\]
For sufficiently large \(X\), uniformly for \(u\le h\le L+\log2\),
\[
 \boxed{\quad
 \#\{N\in(X,2X]:N\equiv1\bmod6,\ 
         N=AB\text{ for some } A,B\ge X^b,\ \log R_X(N)\ge h\}
       \ll_{b,C_0} X\exp\{-\tau+O_{b,C_0}(\tau/H)\}.
 \quad}                                                        \tag{2}
\]
For \(h=o(L)\), the exponent in (2) is \(-h/2+O_{b,C_0}(h/H)\). This theorem requires no prime distribution theorem, no twin-palette size assumption, and no independence between genealogies and residue classes.

Indeed, each fixed integer factor \(A\) or \(B\) of \(N\) has an actual forest consisting of the trees of all its prime factors. They are at least five because \(N\equiv1\bmod6\). The complete-tree budget, summed over the actual factors with multiplicity, gives at most \(C_1\log A\) or \(C_1\log B\) literal vertices. In particular both forests have \(O(L)\) vertices. Every label in \(R_X(N)\) occurs in at least one of these two forests, so one of the forests contains shared distinct labels of total log-height at least \(h/2\). Designate its integer factor by \(A\) (swap \(A,B\) if needed). From that forest take enough of these distinct band labels to first exceed log-height \(\tau\), producing a squarefree product \(g_0\) with
\[
       \tau\le \log g_0\le\tau+C_0u,\qquad g_0\mid N-2,\qquad
       |\{q:q\mid g_0\}|\le(\tau+C_0u)/u.                     \tag{3}
\]
In particular \(g_0\le X^{3b/4}\) for large \(X\), since \(u=o(L)\).

Fix the integer \(A\). Its whole actual forest, including its band labels, is now fixed; there is no need to resample even one of its component prime histories. The number of possible products \(g_0\) as in (3), dropping the condition \(g_0\mid N-2\) for this upper, is at most
\[
 \sum_{j\le(\tau+C_0u)/u}\binom{\lfloor C_1 L\rfloor}{j}
 \le\exp\{O_{b,C_0}((\tau/u+1)\log(e L u/\tau))\}
 \le\exp\{O_{b,C_0}(\tau/H)\}.                               \tag{4}
\]
Enlarging \(C_1\) when needed suffices for integer rounding. Here \(\tau\ge u/2\) for large \(X\), \(u=H^2\), and \(\log(e L u/\tau)=O(H)\). This is why even the **entire** descendant forest, rather than only a fixed prefix, can be used without an exponential-in-\(L\) choices cost. We are selecting at most \(O(\tau/u)\) distinct high labels out of only \(O(L)\) actual vertices.

For each such \(A,g_0\), the only remaining coordinate is the other integer factor \(B\). As \(g_0\) is odd, \(g_0\mid AB-2\) requires
\[
                         AB\equiv2\bmod g_0.
\]
If \(A\) is not invertible there are no solutions. Otherwise this is one reduced residue for \(B\) modulo \(g_0\). We have \(X^b\le A\le 2 X^{1-b}\), hence \(X/A\ge X^b/2\gg g_0\). The total number of possible \(B\) in the required product range is \(O(X/(A g_0))\), even counting all ordinary integers in that interval. The same bound holds when \(A\) and \(B\) have common prime factors or are equal: we have just dropped any such further restrictions.

Summing over the fixed \(A,g_0\) gives
\[
 \#\{N\text{ as in (2)}\}
   \ll X\exp\{-\tau+O_{b,C_0}(\tau/H)\}
                     \sum_{X^b\le A\le2 X^{1-b}}\frac1A .
\]
The last sum is \(O(L)\), whose log \(O(H)\) is absorbed in \(O_{b,C_0}(\tau/H)\) since \(\tau\ge H^2/2\). A counted \(N\) may have several witness factorizations or choices of \(g_0\); the resulting pair count is an upper, not an unwarranted uniqueness assertion. This proves (2). A rough composite always has a factorization with both components at least \(X^b\), by isolating one genuine prime factor and taking the product of all others. The grouping into two macroscopic integer components is what permits the uniform half-height exponent, irrespective of how many literal prime factors occur in either component.

## 3. Consequence at the actual sparse R68 count and pressure scale

Let \(\mathcal C_X\) be the distinct population constructed in R68 with fixed parameters \(j,\eta,b\), and \(\lambda>0\) for the weighted assertion. Put

\[
                 \ell=\log^{(j+1)}L .
\]

For \(n=dr\in\mathcal C_X\), the specified band tags in \(d\) are distinct, \(\log d\ge(1-3\eta)L\), and each genuine label satisfies

\[
       -C\log q/\ell\le G(q)\le-c\log q/\ell .
\]
R68 supplies, on the same population,
\[
 \#\mathcal C_X\ge(X/L^2)e^{-C L/\ell},\qquad
 \sum_{n\in\mathcal C_X}e^{-\lambda G(n)}
                                  \ge(X/L^2)e^{c L/\ell},
 \qquad |G(n)|\le C' L/\ell .                                \tag{5}
\]

Here the constants are fixed before \(X\); \(G\) is the actual completely additive compensated genealogy observable of R67--68. Its compensation cutoff is fixed. Define \(R_d(N)\) as the product of those specified labels \(q\mid d\) that occur anywhere in the full stopped factor genealogy of \(N\); for composite \(N\) this means the union of the actual component forests, and for prime \(N\) its one actual root genealogy. Since \(d\mid N-2\), \(R_d(N)\le R_X(N)\) in the composite case. In the prime case \(D(N)=dr\), so \(R_d(N)=d\) exactly.

Take \(h=M L/\ell\), with \(M\) fixed sufficiently large. This satisfies the range of (2) when \(X\) is large (because \(j\) is fixed and \(\ell\to\infty\)). Equations (2) and (5) imply

\[
 \#\{n\in\mathcal C_X:\ N\ {\rm composite},\
                      \log R_d(N)>M L/\ell\}
                 \ll X e^{-M L/(4\ell)}
                 =o(\#\mathcal C_X).
\]

For the weighted count, multiply the exceptional number by at most \(e^{\lambda C'L/\ell}\), the actual maximum weight in (5). Increasing \(M\) if necessary gives

\[
 \sum_{\substack{n\in\mathcal C_X:\ N\ {\rm composite}\\
                      \log R_d(N)>M L/\ell}}e^{-\lambda G(n)}
                     =o\left(\sum_{n\in\mathcal C_X}e^{-\lambda G(n)}\right).
                                                                  \tag{6}
\]

These estimates even give an exponentially vanishing relative error on scale \(L/\ell\), after the fixed logarithmic factors are absorbed. If a relative Chen result or other switching theorem supplied a \(P_2\) subcohort of comparable size or mass within the same population, (6) would remain negligible on that subcohort. Merely finding an isolated semiprime, or an arbitrarily smaller subcohort, would not justify that conditional conclusion.

For the remaining composite points, the single-copy sum of the originally selected actual tag costs retained anywhere in the forest is bounded by

\[
 \left|\sum_{q\mid R_d(N)} G(q)\right|
       \ll\frac{\log R_d(N)}{\ell}
       \ll\frac{L}{\ell^2}
       =o(|G(d)|),\qquad |G(d)|\asymp L/\ell.                 \tag{7}
\]

This compares exactly the originally specified source labels and their actual history values, not just their heights or a separately configured sample. A genuine prime parent instead inherits the entire source \(d\) at its first step and \(G(N)=G(dr)+O(1)\) by its genuine nonterminal recursion. Thus the analogue of that identity is **not a source-label transport** after substituting a rough composite on the same actual population. Even an ideal relative \(P_2\) extraction from R68 cannot be combined with preservation of the specified whole-tree rare profile on a relative positive portion of its composite output.

The theorem does not bound repetitions of one label already shared, the contributions of other labels, or a possible small value of \(G(N)\) realized by an unrelated forest. In particular, it does not assert that \(G(N)\) is large for the composites, or preclude a genuinely different mechanism proving such a cost bound in the favorable direction. A numerical equality of total costs could occur without a literal shared source. The result concerns the selected original rare tags with their original single-copy weights. It also does not prove a relative \(P_2\) count on this family; in (6) that conditional comparison is explicitly conditional on the same mass.

## 4. Why using previously accessible small labels instead cannot retain the same density

One might try to avoid the high-label loss by using only labels in the existing typical-root support range (R33--35 and the classical variants). This does not preserve the near-full source's subpower count. More generally, fix \(C>0,\rho>0\), and set \(Y=L^C\). For any fixed \(0<s<\min(1,1/C)\), the number of integers \(n\le2X\) divisible by a \(Y\)-smooth integer \(d\ge X^\rho\), even allowing repeated factors, satisfies the elementary bound

\[
 \begin{split}
 \#\{n\le2X:\exists\,d\mid n,\ d\ge X^\rho,\ P^+(d)\le Y\}
 &\le 2X\sum_{d\ge X^\rho,\ P^+(d)\le Y}\frac1d\\
 &\le 2X^{1-\rho s}
        \prod_{p\le Y}(1-p^{-(1-s)})^{-1}\\
 &\le X^{1-\rho s+o(1)} .
 \end{split}                                                    \tag{8}
\]

Indeed the log of the last Euler product is \(O_s(\sum_{m\le Y}m^{-(1-s)})=O_s(Y^s)=o(L)\). This upper is about ordinary actual integers; imposing that their neighbor is prime or rough can only decrease it. Thus retaining a fixed positive fraction of log-height through a source composed entirely of any fixed polylogarithmic palette already imposes power-sparse density. The old typical-root accessibility of labels up to \(L^c\) cannot be directly applied to the near-full subpower-density source by simply shrinking the tag band to that scale. This is an additional source-budget limitation, independent of (2).

**Status.** The main new result is (2)--(7), a full-depth, literal, quantitative exclusion of specified rare-source transmission through a composite rough stop, on the *actual* R68 normalization. It applies even if a relative near-prime switching input were to be granted. It leaves open new genuine-prime extraction and unrelated low-cost genealogies, and gives no new terminal supply. No unproved Chen-like result is used as a fact, and no inference of primality from roughness or a bounded number of prime factors is made.
