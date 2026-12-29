# R57: the adjacent exact zero gate, without a prime mask

Keep the actual stopped history and occurrence count \(F\) of internal label 23. On positive integers coprime to 6, put \(g(n)=1_{F(n)=0}\), extending g by zero off the units; it is completely multiplicative. Write Z for the zero primes \(p>3\) and \(\mathcal S\) for their integer multiplicative monoid, including 1. All terminal primes belong to Z, \(23\notin Z\), and \(D(p)\in\mathcal S\) for every \(p\in Z\).

Let
\[
    A(X)=\sum_{\substack{X<n\le2X\\n\equiv5\ (6)}}g(n)g(n+2),\quad L=\log X ,
\]
and \(T_2(X)=\#\{X<p\le2X:p,p+2\text{ prime}\}\). With the counting at large X, the residue restriction includes all these twin lower endpoints. We prove
\[
                \boxed{A(X)=T_2(X)+O(X/L^3).}                     \tag{1}
\]
This keeps **no primality mask on either input** of the correlation. The error counts the actual non-twin rows and is nonnegative. It is unconditional and classical. A prefix version follows by summing dyads.

We use only the classical R56 [zero-history depth theorem](../round-56/zero-history-largest-child-depth.md) and its lemmas:
\[
 \begin{gathered}
  \#(Z\cap(Y,2Y])\ll Y/(\log Y)^2,\qquad
  \#\{q\in Z\cap(Y,2Y]:q\text{ nonterminal}\}\ll Y/(\log Y)^3,\\
  \sum_{a\in\mathcal S}1/a<\infty,\qquad
  \sum_{\substack{a\in\mathcal S\\\log a>T}}1/a\ll1/T,\qquad
  \sum_{a\in\mathcal S}(1+\log a)^\sigma/a<\infty\ (0\le\sigma<1).
 \end{gathered}                                                     \tag{2}
\]
Also \(\mathcal S\)-integers near Y whose largest prime is at most \(Y^\delta\) have count \(O_A(Y/(\log Y)^A)\) for each fixed A and sufficiently small fixed \(\delta=\delta(A)\), by the R56 Rankin argument.

## 1. Actual false-pair count

Both-prime rows are exactly the asserted positive twin count. On a false row at least one of \(n,n+2\) is composite. Name that composite \(u\), and the other endpoint \(v=u+2s\), \(s=\pm1\). Thus \(u,v\in\mathcal S,\ u,v\asymp X\). Each orientation can be counted separately. Write
\[
                    u=a q,\quad v=b r,\qquad a,b\in\mathcal S,
\]
where q,r are their literal largest prime factors. In particular q,r are true primes in Z, and \(a\ge5\); \(b=1\) is possible. Multiple occurrences of a largest prime are not discarded: the other copies occur in a or b.

First delete rows where either q or r is at most \(X^\delta\), using the ordinary smooth deletion for a fixed \(A>3\) and a sufficiently small fixed \(\delta\). Each removed endpoint determines at most two rows, so this costs \(o(X/L^3)\). Thereafter all largest factors have fixed positive-power height.

Fix \(0<\epsilon<1/10\). If either \(a>X^\epsilon\) or \(b>X^\epsilon\), ignore the other endpoint. For instance at fixed a, q lies in an interval at height \(\asymp X/a\ge X^{\delta+o(1)}\). The zero-prime bound in (2) gives \(O_\delta(X/(aL^2))\) such q. The harmonic tail in (2), over \(a>X^\epsilon\), costs \(O(1/L)\). Both large-cofactor cases are therefore \(O(X/L^3)\).

Now \(a,b\le X^\epsilon\), hence all q,r have log-height \(\asymp L\). If q is nonterminal, ignore v again and apply the R56 depth-one bound to q at its actual scale \(X/a\). Summing \(O(X/(aL^3))\) over a uses the finite harmonic sum in (2), giving \(O(X/L^3)\).

It remains that q is a true terminal prime. For fixed a,b one has \((a,b)=1\), since any common divisor divides the difference 2 and a,b are odd. In the actual u-coordinate the congruences
\[
             u=0\bmod a,\qquad u=-2s\bmod b
\]
give one residue class modulo \(ab\). The lattice parameter has a free interval of length \(Q\asymp X/(ab)\ge X^{1-2\epsilon}\). Three prime forms in that parameter must hold:
\[
                     q=u/a,\qquad q+2s'=u/a+2s',
                          \qquad r=(u+2s)/b,
\]
for some \(s'=\pm1\) (the actual terminal partner). They have positive slopes. In the physical u-coordinate their rational zero roots are \(0,-2s'a,-2s\), distinct because \(a\ge5\). Their lattice roots remain distinct. All tested primes exceed the upper-sieve cutoff by their actual dyad heights. R04's elementary fixed-form upper sieve bounds the count by
\[
 O\!\left(\frac{X}{abL^3}\,\mathfrak S_z+(X/(ab))^{3/5}\right).
\]
For these three forms the product \(\Delta\) of slopes and pair determinants in the lattice coordinate is a nonzero integer of size \((3+ab)^{O(1)}\). This follows immediately from the lattice substitution \(u=u_0+ab t\), with \(0\le u_0<ab\); the slopes are b,b,a and each constant is bounded by \(O(ab)\). The fixed-form singular factor is
\[
       \mathfrak S_z\ll\prod_{\ell\mid\Delta}(1+C/\ell)
                           \ll(1+\log\log(3+ab))^C .
\]
The finitely many small primes have bounded local factors (an inadmissible cell gives zero). The pairwise slopes and determinants pay every degeneracy at larger primes, and the reciprocal-prime maximum over divisors of a nonzero integer yields the last bound. The rounding term is absorbed uniformly into \(X/(abL^3)\) since Q has a fixed positive power margin. Finally
\[
  \sum_{a,b\in\mathcal S}\frac{(1+\log\log(3+ab))^C}{ab}<\infty
\]
by (2), bounding the log-log power by any fixed positive power \(<1\) of \(1+\log(ab)\). Summing the sieve upper over a,b and the finitely many signs proves \(O(X/L^3)\). This establishes (1). We used no independence of largest primes or factor sets and did not estimate the false rows by the count of an arithmetic model.

## 2. Stronger conditional scale under a finite terminal set

Under the finite-twin alternative, R56 also gives a purely classical arbitrary inverse-log bound for all zero primes, not merely nonterminal primes, by combining bounded-depth and deep paths.

Let \(K(p)\) be the number of largest-child edges to a terminal. For each fixed integer \(m\ge1\), the set of Z-primes of depth \(K<m\) has count \(O_{m,A,E}(Y/(\log Y)^A)\) for every fixed A. Induct on m: depth \(0\) is the assumed finite terminal set; for a nonterminal of depth \(<m\) its actual largest child has depth \(<m-1\). Delete the \(\mathcal S\)-smooth neighbor sector as in R56, then write \(D(p)=a q\), \(q\ge Y^\delta\). The inductive low-depth count for q is \(O(Y/(a(\log Y)^A))\) uniformly at this power height. Summing \(\sum_{\mathcal S}1/a\) proves the induction. This does not assume that **other** children have smaller depth.

For the complementary \(K\ge m\), R56 bounds the zero count by \(O_m(Y/(\log Y)^{m+2})\). Choose fixed m after A. Consequently under finite E,
\[
       \#(Z\cap(Y,2Y])\ll_{A,E}Y/(\log Y)^A
                       \qquad (A>0\ {\rm fixed}).
\]
The ordinary \(\mathcal S\)-count satisfies the same arbitrary inverse-log bound: delete its smooth sector, then enumerate its true largest prime \(q\in Z\), \(q\ge Y^\delta\), and sum over its cofactor a with the finite harmonic weight. Hence
\[
                   A(X)\ll_{A,E} X/L^A\qquad(A>0\ {\rm fixed}) .   \tag{3}
\]
The separate R56 [growing largest-child theorem](../round-56/zero-history-growing-largest-child-depth.md) sharpens this conditional statement quantitatively. It gives, under finite E, zero-prime dyad counts
\[
      \#(Z\cap(Y,2Y])\ll_E Y\exp(-c H_Y^2/\log H_Y),\qquad H_Y=\log\log Y.
\]
This strength transfers to the ordinary \(\mathcal S\)-count. With \(J=\lfloor H/(20\log H)\rfloor\), discard the \(\mathcal S\)-integers of size comparable with X whose largest prime is at most \(X^{1/(4J)}\); their count is \(O(Xe^{-c' JH})\) by exactly the growing smooth Rankin estimate in that R56 note (use \(s=1-JH/L\) and the bounded tilted Euler product). For the remaining integers write \(n=a q\) with its true largest prime \(q\in Z\). At fixed a its dyad height \(Y\asymp X/a\) satisfies \(\log Y\ge L^{0.9}\) for large X, because \(q>X^{1/(4J)}\). Hence \(H_Y\ge0.9H+O(1)\), and the conditional growing-depth bound gives at most \(O_E((X/a)e^{-c'' H^2/\log H})\) choices for q. Sum the finite \(\sum_{\mathcal S}1/a\). In particular
\[
              A(X)\ll_E X\exp(-c'''H^2/\log H).
\]
All these bounds are conditional on finite E and use the independently audited growing-depth estimate, not a uniform extrapolation of the fixed-m proof. They supply another sufficient route: **any** independent lower of order \(X/L^{A_0}\) for one fixed \(A_0\) along unbounded scales would contradict finite E. It can be much smaller than the false error in the unconditional (1). None of these estimates supplies such a lower.

## 3. Why the ordinary nonpretentious two-point theorem gives no lower

For a fixed Dirichlet character \(\chi\), and even uniformly in arbitrary real t, the pretentious distance of g satisfies
\[
 \sum_{p\le X}\frac{1-\Re(g(p)\overline{\chi(p)} p^{-it})}{p}
       \ \ge\ \sum_{p\le X,\ p\notin Z}1/p
                  =\log\log X+O(1)
\]
by (2). Thus the uniform nonpretentiousness hypothesis of the corrected Elliott theorem of [official OpenAI #007](https://github.com/openai/math/blob/main/lean/docs/007.md) is directly satisfied. Its ordinary two-affine-form conclusion for \(6k+5,6k+7\) is \(A(X)=o(X)\), not a lower or relative approximation at a sparse count scale. Here it is already weaker than (1). The unweighted prime mask has disappeared, but so has any positive main supplied by that theorem.

Using fixed Fourier characters of \(F\) only yields residue or periodic tests, not \(F=0\). To make such a congruence coincide with the actual zero count would require modulus exceeding the possible \(O(\log X)\) occurrence range on these intervals and corresponding moving-parameter error bounds; the cited fixed correlation theorem supplies neither. A representation of the exact atom by a Fourier average has no positivity on the individual signed frequencies.

## 4. A concrete true false-positive supply for the truncated weighted sieve

The failure of a fixed-power lower sieve here is not just a formal parity caveat. Let \({\cal B}=\{q>3:q\text{ prime},23\mid D(q)\}\) be the positive-F prime classes of R56. For a small fixed \(\theta>0\), put \(z=X^\theta\) and define the actual truncated zero gate
\[
      g_z(m)=1_{\text{no prime }\ell\le z,\ \ell\notin Z,\ \ell\mid m}.
\]
It is a relaxation of g. For sufficiently small fixed theta there are
\[
                    \gg_\theta X/L^2                              \tag{4}
\]
actual rows \(X<n\le2X,\ n\equiv5\bmod6\) on which \(g_z(n)g_z(n+2)=1\) but \(g(n)=0\).

Indeed take \(n=5q\) for true primes \(X/5<q\le2X/5\) with \(q\equiv1\pmod6,\ q\equiv2\pmod {23}\), the one specified reduced class modulo 138. Then \(q\in{\cal B}\), so \(F(q)>0\); 5 is an actual terminal prime, so \(F(5q)>0\). Meanwhile \(q>z\) and \(5\in Z\), so \(g_z(5q)=1\). Require the actual integer \(5q+2\) to be fully z-rough, a stronger condition than the other truncated zero test. In the prime variable q this is the usual one-root lower sieve: the roots at 2,3,5,23 are already passed, since q is in the fixed class and \(5q+2\equiv12\bmod23\); each other sieve prime excludes one reduced q residue. The classical Bombieri--Vinogradov theorem for the actual prime q, including its fixed class, and the dimension-one lower fundamental lemma for sufficiently small fixed theta give \(\gg X/(L\log z)\gg_\theta X/L^2\) such q. The map \(q\mapsto n=5q\) is injective. All (4) are false for the **exact** zero gate, regardless of whether \(n+2\) is prime or composite.

Thus the usual fixed-power two-form lower-sieve scale is genuinely attained by false rows of the truncated gate, larger by a power of L than the error for the exact gate in (1). One cannot use (1)'s error to subtract them or transfer a positive truncated-gate lower to an exact lower. Exclusion of the large forbidden prime factors is still necessary.

## 5. Pratt-tree comparison and the exact lower still missing

Ford's primary paper [Sieving very thin sets of primes, and Pratt trees with missing primes, arXiv:1212.3498v2](https://arxiv.org/pdf/1212.3498), Theorem 1, gives a power upper for a prime set closed under every prime divisor of \(p-1\) and omitting a prime. That hypothesis is not the actual signed \(p-2e(p)\) relation, and our terminal leaves are genuine two-way adjacent prime stops rather than the strictly decreasing \(p-1\) recursion. One cannot invoke its spectral proof directly on this set. More importantly it supplies **no lower**: Ford's introduction expressly leaves infinitude of a prime set avoiding a fixed Pratt-tree label as a conjecture. This is a closely matching difficulty, not a theorem producing positive zero histories. The classical starting sieve in R56 is analogous to Ford's Proposition 1; no Artin-related upper transfer is needed for (1).

Generic complete multiplicativity and convergence of \(\sum_{p:g(p)=1}1/p\) likewise do not imply infinite adjacent pairs, even in examples with an existing adjacent pair. For example take \(g_0=1_{\langle5,7\rangle}\), the indicator of the multiplicative monoid of the two primes. It satisfies those numerical conditions and has the pair \((5,7)\), but its fixed-gap pairs are finite by the standard S-unit theorem applied to \(n/2-(n+2)/2=-1\) with the fixed prime set \(\{2,5,7\}\). This is an ordinary counterexample to a generic multiplicative-set implication; it is not a model of all the zero-history recurrence constraints and no growing-exponent congruence admissibility is asserted for it.

The actual required lower for (3) must exploit more than these generic ordinary count and local-factor statistics. A specified fixed inverse-log lower for \(A(X)\) along arbitrarily large scales, or a lower exceeding the false atom in (1), would be sufficient. Neither the verified prime-label closure, the ordinary correlation theorem, the classical lower sieve, nor the cited Pratt upper gives it. The positive supply (4) is expressly false for the exact test and not a proposed route to twin infinitude.

**Status.** (1) is a classical exact-error asymptotic reduction with the prime mask removed, and (3) is the finite-terminal arbitrary-log alternative. Non-twin false rows are actually counted by the positive upper. The concrete lower (4) shows why a standard truncated-root lower cannot close the gap. No lower on the genuine exact adjacent gate at the needed scale, or twin infinitude, is established.
