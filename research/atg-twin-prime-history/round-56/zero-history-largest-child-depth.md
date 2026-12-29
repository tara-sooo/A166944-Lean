# R56: the zero-history atom and arbitrarily deep largest-child suppression

Use the literal occurrence count \(F\) of the internal label 23 from [R55 variance-gap](../round-55/variance-gap.md). Its positive slope is proved there, but is not needed here. The analytic inputs to the new depth bounds are only the classical prime number theorem in fixed progressions, Mertens estimates and the elementary upper-sieve estimate [R04 sieve-moments, (A)](../round-04/sieve-moments.md). We make no finite-twin hypothesis and do not require Hughes for the upper bounds. Hughes is considered separately in the lower-supply discussion.

Let \(Z=\{p>3:p\text{ prime},F(p)=0\}\), and let \(\mathcal S\) be its integer multiplicative monoid, including 1 (all its prime factors exceed 3). Thus \(F(n)=0\) on units exactly when \(n\in\mathcal S\). For a nonterminal \(p\in Z\), \(p\ne23\) and all prime factors of \(D(p)=p-2e(p)\) are in Z. All genuine terminal primes are in Z. Define \(K(p)=0\) at terminals, and \(K(p)=1+K(P^+(D(p)))\) at nonterminal \(p\in Z\), following the true largest child. This is well-defined by strict descent: for composite D the largest child is at most \(D/5<p\). It describes that one canonical branch, not the maximum or minimum depths over the whole forest.

For each fixed integer \(m\ge0\), put
\[
 Z_m(X)=\{X<p\le2X:\ p\in Z,\ K(p)\ge m\},\qquad L=\log X,\ H=\log L.
\]
We prove
\[
                  \boxed{|Z_m(X)|\ll_m X/L^{m+2}.}                 \tag{1}
\]
In particular the exact unweighted zero statistic on prime roots satisfies
\[
 \boxed{\#\{X<p\le2X:p\ \mathrm{prime},\, F(p)=0\}
                         =2T_2(X)+O(X/L^3).}                     \tag{2}
\]
Here \(T_2(X)\) counts lower endpoints in the dyad. Endpoint crossing costs O(1). The false zero-root contribution with at least two edges on the largest-child path is \(O(X/L^4)\), and similarly for every fixed deeper path.

## 1. Harmonic and ordinary counting inputs for the actual zero semigroup

There is a purely classical starting estimate, avoiding the moment or moving-weight input. Let
\[
 {\cal B}=\{q>3:\ q\text{ prime},\;23\mid D(q)\}.
\]
These are the two reduced prime classes given by \(q\equiv e\pmod6,\ q\equiv 2e\pmod {23}\), \(e=\pm1\), modulo 138. For \(q\in{\cal B}\), \(D(q)\) cannot itself equal 23 (neither 21 nor 25 is prime). Hence its actual composite neighbor contains the child 23, which has F-value one. In particular \({\cal B}\cap Z=\varnothing\). Fixed-class PNT and partial summation give
\[
 \sum_{q\in{\cal B},q\le z}1/q=\frac1{22}\log\log z+O(1).
\]
Every positive root p in Z has \(D(p)\) supported on Z, also at terminal roots (their partners are zero). Thus \(D(p)\) avoids every prime in \({\cal B}\), not merely the single prime 23. This gives the stronger first sieve: for each fixed sign e, sieve the actual p for primality and \(p-2e\) for exclusion of all \({\cal B}\)-primes, up to a fixed small power \(z=Y^\kappa\). At primes above 3 the first root is always present, and the second is a distinct root when the sieve prime belongs to \({\cal B}\). The elementary proof of R04 (A) applies with these one or two roots (fixing or just dropping the finite class primes). The product upper is \(O((\log Y)^{-1-1/22})\); all shifted values are above z for large Y. It follows that
\[
 |Z\cap(Y,2Y]|\ll Y/(\log Y)^{1+1/22}.
\]
In particular \(\sum_{q\in Z}1/q<\infty\). Now repeat the same elementary upper sieve, excluding on the \(D(p)\) side **every** sieve prime above 3 outside Z. Closure of the zero roots justifies all of these exclusions. Its forbidden harmonic sum is \(\log\log z+O(1)\), by Mertens and the convergent reciprocal sum of Z. The local product is therefore \(O((\log Y)^{-2})\), and the elementary upper yields \(|Z\cap(Y,2Y]|\ll Y/(\log Y)^2\). This proves (1) for \(m=0\). The R04 moving-weight bound is another way to obtain this base, but is not an input to the following proof.

It follows by dyadic summation that
\[
              \sum_{\substack{q\in Z\\\log q>T}}\frac1q
                               \ll \frac1{1+T}.
\]
For \(h_k=\sum_{a\in\mathcal S,\,\Omega(a)=k}1/a\), the Euler product gives \(\sum_k2^k h_k<\infty\), since \(q\ge5\) and \(\sum_{q\in Z}1/q<\infty\). If \(\log a>T\) and \(\Omega(a)=k\ge1\), at least one prime divisor has logarithm \(>T/k\). Therefore
\[
 \sum_{\substack{a\in\mathcal S\\\log a>T}}\frac1a
 \le \sum_{k\ge1}h_{k-1}\!\!\sum_{\substack{q\in Z\\\log q>T/k}}\frac1q
 \ll T^{-1}\sum_{k\ge1} k h_{k-1}\ll T^{-1}.                     \tag{3}
\]
No independence of arithmetic children is asserted here. These ordinary convergent Euler products in particular imply
\[
                \sum_{a\in\mathcal S}\frac{(1+\log a)^\sigma}{a}
                       <\infty\qquad (0\le\sigma<1).              \tag{4}
\]

We also need ordinary counts of \(\mathcal S\). For every fixed \(A>0\) choose a small fixed \(\delta>0\) with \(2A\delta<1\). The number of \(a\in\mathcal S\) of size at most \(3Y\) whose largest prime is at most \(Y^\delta\) is \(O_A(Y/(\log Y)^A)\). Indeed put \(s=A\log\log Y/\log Y\); Rankin gives
\[
 (3Y)^{1-s}\prod_{\substack{q\in Z\\ q\le Y^\delta}}
                       (1-q^{-1+s})^{-1}.
\]
The product is bounded: writing \(u=\log Y\), one has
\[
 \sum_{\substack{q\in Z\\q\le Y^\delta}} q^{-1+s}
 \le \sum_{q\in Z}1/q+s\int_0^{\delta u}e^{sv}
                   \sum_{\substack{q\in Z\\\log q>v}}1/q\,dv
 \ll 1+s e^{s\delta u}\log(1+\delta u)\ll1 .
\]
Higher local powers are uniformly bounded, since \(s\to0\) and all \(q\ge5\). This proves the smooth deletion.

Consequently, on any fixed-ratio dyad one has
\[
                     \#(\mathcal S\cap[Y/2,3Y])\ll Y/(\log Y)^2.  \tag{5}
\]
After discarding the smooth values, write \(a=bq\) with its largest prime \(q\in Z\), \(q\ge Y^\delta\), \(q\asymp Y/b\). For each b the already established m=0 bound gives at most \(O_\delta(Y/(b(\log Y)^2))\) choices in the required q interval. Summing b using (3) proves (5). This is only an ordinary semigroup upper bound and uses no shift-primality comparison.

## 2. Induction on the largest-child depth

Assume (1) for all indices below fixed \(m\ge1\). Follow at most \(m+1\) largest-child edges on a zero root. At a nonterminal parent \(p\asymp Y\), write
\[
                   p=a q+2s,\quad s=\pm1,\quad
              q=P^+(D(p))\in Z,\quad a\in\mathcal S,\ a\ge5 .
\]
This remains correct with repeated largest factors; only the value q is chosen and the other copies belong to a.

Choose a fixed \(\epsilon<1/[100(m+2)]\). Call this edge small if \(a\le Y^\epsilon\). Along any prefix of at most \(m+1\) small edges, for fixed actual cofactors and signs the original root is an injective affine function of the current parent. With \(A_*\) the product of the preceding cofactors, current parent scale is \(Y\asymp X/A_*\); throughout these fixed prefixes \(Y\ge X^{0.97}\) eventually. Intervals may be covered by O_m(1) dyads. Indeed the fixed affine shifts change a large height by only fixed relative factors, and each successive small cofactor removes at most \(\epsilon\log Y\). Each prefix sum is paid by the finite harmonic factor \((\sum_{a\in\mathcal S}1/a)^{m+1}\) and finitely many signs.

At any current parent, discard \(q\le Y^\delta\), choosing the preceding smooth-deletion exponent for \(A\ge m+4\). Its actual D belongs to the just-counted smooth semigroup; each possible D has at most two shifted parents. For a fixed prefix this costs \(O_m(Y/L^{m+4})\), and summing prefixes costs \(O_m(X/L^{m+4})\). Henceforth every child is of at least fixed positive power height. No smooth distribution on primes is assumed.

### First large cofactor at step i

Suppose the first large-cofactor edge is at \(1\le i\le m+1\). Fix the preceding small prefix. Split the current \(a\in\mathcal S\) with \(a>Y^\epsilon\) into dyads \(B\le a<2B\); thus \(B\gg Y^\epsilon\). The child t is in \([Q_0/4,4Q_0]\) with \(Q_0=Y/B\ge X^{c_m}\) for some fixed \(c_m>0\) by the preceding smooth deletion. Its remaining depth is at least \(r=\max(m-i,0)<m\). The inductive input bounds the child set in this interval by \(O_m(Q_0/L^{r+2})\).

Fix the signs. For a variable t let \(f(t)\) count those \(a\in\mathcal S\cap[B,2B)\) for which the i ancestor forms (from \(p_{i-1}=at+2s\) up through \(p_0\)) are all prime. They are
\[
           A_\ell a t+2s A_\ell+B_\ell\quad (1\le\ell\le i),
\]
where \(A_\ell\) is a positive integer, \(B_\ell\) is even, and both depend only on the fixed prefix. Their roots are \(C_\ell/a\), where \(C_\ell=-2s-B_\ell/A_\ell\). The \(C_\ell\) are nonzero and distinct: a composition of a nonempty consecutive string of the affine maps from zero gives a nonzero constant (after its first step of magnitude 2, every multiplier ≥5 strictly grows its absolute value even after the signed addition of 2). For nonvanishing at the variable zero, start instead at \(2s\) and use the same inequality. Thus no root coincides with the root of t. Across different a and a' a collision requires \(a'=(C_{\ell'}/C_\ell)a\); for each a there are at most \(i^2\) possible neighbors. The finite collision graph on the actual a labels can be greedily colored with at most \(i^2+1\) colors, so within each color every form from distinct labels has distinct roots. This inverse-ratio coloring works for all fixed prefix lengths and does not extend the two-level parity argument without justification.

Let \(h=\lfloor H/(2i)\rfloor\). Work in one such color first. By (5) its cardinality is at most \(N_B=C_m B/L^2\), taken as a numerical upper bound, not a lower on actual cardinality. In particular this upper is of polynomial size. Expand the h-th moment of f among prime t in the containing interval. For \(\ell\) distinct cofactors among the h positions, there are at most \(h^{2(h-\ell)}N_B^\ell\) ordered tuples as in R04. There are \(i\ell+1\le 2\lfloor H\rfloor+1\) distinct prime forms including t. All tested values on the actual dyad are above its sieve cutoff, and their coefficients/determinants are at most \(X^{O_m(1)}\). The R04 (A) bound and its rough singular upper give main
\[
 O_m\!\left(Q_0 (C_m H^2/L)^{i\ell+1}\right)
\]
per tuple, plus \(O(Q_0^{3/5})\). Since \(N_B(H^2/L)^i\gg h^2\), the sum of these main upper terms is controlled by the \(\ell=h\) term. The total counting remainder \(O(N_B^h Q_0^{3/5})\) is negligible against this upper main scale since \(Q_0\ge X^{c_m}\) and \(h=O(H)\). Accounting for the fixed number of colors by Minkowski gives
\[
 \boxed{\left(\sum_{t\ {\rm prime}} f(t)^h\right)^{1/h}
         \ll_m (Q_0/L)^{1/h} H^{C_m}\, B/L^{i+2}.}                \tag{6}
\]
The extra \(L^{-2}\) in the cofactor cardinality, compared to a dense integer interval in the original moment estimate, comes from the actual zero semigroup bound (5).

Hölder on the actual child set of depth at least r gives, since \(L^{(r+1)/h}=O_m(1)\),
\[
 \sum_{t\in Z,\ K(t)\ge r} f(t)
 \ll_m (Q_0/L^{r+2})^{1-1/h}(Q_0/L)^{1/h}
             H^{C_m} B/L^{i+2}
 \ll_m Y H^{C_m}/L^{r+i+4}.
\]
Sum O(L) B-dyads, and the small-prefix harmonic weights. Since \(r+i\ge m\), the first-large-cofactor contribution is
\[
                  O_m(X H^{C_m}/L^{m+3})=o(X/L^{m+2}).
\]
This argument also covers the \((m+1)\)-st large edge when the child is not required to have any further depth. No tag transfer is asserted for a specified individual long cofactor.

### All remaining edges small

For a root of depth at least m the earliest terminal is after m edges. If it stops there, use the variable \(t=p_m\), its actual prime partner \(t\pm2\), and all m ancestors: there are \(m+2\) genuine prime forms. Their rational roots are distinct; evaluation of any ancestor form at the root \(t=\mp2\) of the terminal partner cannot yield zero because the multipliers ≥5 preserve absolute value ≥2 and grow it. If it has not stopped at m, complete one further small edge and use \(p_{m+1}\) and its \(m+1\) ancestors, again \(m+2\) distinct forms. Pairwise distinctness of the ancestor roots follows from the nonzero consecutive affine constants as above. All these t intervals have \(Q_0\asymp X/A_*\ge X^{0.97}\).

For fixed cofactors apply R04 (A) with this fixed number of forms. If \(\Delta\ne0\) is the product of their slopes and nonzero pair determinants, the singular factor obeys
\[
 \mathfrak S_z\ll_m\prod_{\ell\mid\Delta}(1+C_m/\ell)
       \ll_m (1+\log\log(3+A_*))^{C_m}.
\]
Here \(|\Delta|\le(3+A_*)^{O_m(1)}\); the elementary prime reciprocal maximum over divisors of \(\Delta\) gives the displayed log-log bound, with fixed small primes handled by their bounded factors (inadmissible forms give zero). Hence the actual count per tuple is
\[
 O_m\left(\frac{X}{A_*L^{m+2}}(1+\log\log(3+A_*))^{C_m}
                      +(X/A_*)^{3/5}\right).
\]
The last term is absorbed into \(X/(A_*L^{m+2})\) uniformly on this range. Summation over the finitely many signs and all actual small cofactor tuples in \(\mathcal S\) costs a fixed constant by (4) (any fixed log-log power is bounded by a positive power \(<1\) of the summed logarithms). Thus the total is \(O_m(X/L^{m+2})\). This completes the induction and (1). In particular \(m=1\) gives the false-atom bound in (2).

## 3. The remaining lower-supply obstruction

A new genuine lower for the zero statistic exceeding the false-root upper of order \(X/L^3\) on an unbounded sequence would prove twin infinitude. For example a lower \(\gg X/L^{3-\epsilon}\), fixed \(\epsilon>0\), suffices. The depth estimates alone do not imply such a lower. Under finite twins they permit all high zeros to be extremely rare or absent.

The direct bounded multiplicative test is \(f(n)=1_{\mathcal S}(n)\) on units. The full relevant prime sum over this nonnegative majorant is bounded by (3). The exact hypothesis (1.1) of [Hughes, arXiv:2612.15815v1, Theorem 7](https://arxiv.org/html/2612.15815v1) therefore permits no fixed positive density parameter \(\delta\) for this majorant. At \(\delta=0\) the theorem's log-weighted absolute error is \(O_\eta(X L^{-1+\eta})\), or \(O_\eta(X L^{-2+\eta})\) as a prime count. Increasing the majorant to one fulfilling a positive \(\delta\) adds at least \(\delta\log L-O(1)\) to its harmonic mass and does not improve that error to the needed scale. Even the bare ordinary Cramér model on this exact zero semigroup is at most \(O(X H/L^3)\) in prime-count units, by (5) and \(\Lambda_w\ll\log w\asymp H\); it is not proved to have any positive main. The theorem thus supplies no usable lower gap over (2).

The R55 marked-divisor comparison tests fixed real divisor tags; knowing that a root has specified zero children does not enforce that all its children are zero. For the full zero indicator any actual first-mark prime must itself belong to Z. The harmonic supply of Z primes in a high band is at most \(O(1/\log(\text{lower endpoint}))\), and under finite terminal alternatives there is no positive lower for that supply. The generic first-mark deficit estimate cannot be interpreted as a relative estimate for the full zero event. The Gaussian limit for \(F\) under finite terminals concerns its \(\sqrt L\)-scale centered fluctuations and does not give a lower at \(F=0\), a distance of order L from its positive mean. No new zero roots or terminal pairs are inferred from the strict nonterminal upper.

**Status.** The improved zero-atom error and fixed-depth hierarchy are classical paper results using only fixed-class PNT, Mertens and the elementary upper sieve, unconditionally with respect to twin infinitude. The independent arithmetic lower at the zero atom remains open.
