# Infinite occupation flow and a signed log-mass flux at each actual prime

Paper supplement to Rounds 21--23. We use their genuine prime-branch process and their first-passage comparison, together with the relative rare-tag input used in Round 23. All terminal labels and all factors are actual ones. The estimates do not prove a new twin pair.

## 1. A true infinite Green flow, with no hidden influx at a finite label

For each prime \(p>3\) let \(D(p)=p-2e(p)\), \(e(p)=1\) if \(p=1\bmod6\) and \(-1\) otherwise. Write E for the true terminal set (the endpoints of genuine twin pairs above 3). At nonterminals the branch transition has probabilities
\[
 K(p,q)=v_q(D(p))\log q/\log D(p).
\]
Stop at E. Every nonterminal step strictly descends by at least a fixed factor, so a single path visits any given prime at most once. For each actual prime r let
\[
 \rho(r)=\lim_{X\to\infty}\mathbb E_{p\sim\nu_X}
              \Pr_p(\text{visit }r).
\]
The limit exists by Round 21: visiting r from a higher root is precisely exit at label r in the first-passage law with cutoff r. Thus \(\rho(t)=\lambda(t)\) for \(t\in E\).

The following is an exact nonnegative balance on the infinite arithmetic graph:
\[
 \rho(r)=\sum_{\substack{a>r\\a\notin E}}\rho(a)K(a,r).             \tag{1}
\]
For a finite root different from r, its analogous path balance is exact, since the events of entering r through its different parents are disjoint. In passing to the limit, no mass is lost from arbitrarily high parents: a visit to r via a parent \(a>Z>r\) has r as its **first** exit label below Z. Round 21 bounds the limiting probability of this event by
\(\pi_Z(r)+O_\eta((\log Z)^{-b})\), with \(b=1/2-\eta>0\). This tends to zero for the fixed r. All finite parts converge individually, proving (1). This argument is important; summing an asserted asymptotic of each incoming prime over infinitely many parents would not be justified.

More generally for fixed Y and any set \(A\) of primes at most Y,
\[
 \lambda_Y(A)=\sum_{\substack{a>Y\\a\notin E}}\rho(a)\,K(a,A).
\]
The same truncation works because A is finite and its mass in \(\pi_Z\) tends to zero as \(Z\to\infty\). In particular
\[
 \sum_{\substack{a>Y\\a\notin E}}\rho(a)\,K(a,\{q:q\le Y\})
             =1-\lambda(E\cap(Y,\infty)).                         \tag{2}
\]
Indeed a terminal above Y is visited before any crossing below Y. Thus under finite twins every sufficiently high cut carries exactly unit incoming probability flux in the limiting occupation flow, rather than a sum of independent branch surrogates. This fact alone is also compatible with a finite Pratt boundary.

## 2. Actual occurrence counts and signed log mass

For any fixed actual prime r let \(N_r(p)\) count its occurrences in the full actual factor tree rooted at p, stopping at E (the root r itself counts when \(p=r\)). No path has two occurrences of the same r. The same normalized-count recurrence used in Round 21 §3 gives existence of
\[
 c_r=\lim_{X\to\infty}\mathbb E_{p\sim\nu_X}N_r(p)/\log p .
\]
To justify its application to a nonterminal r as well, the function is completely additive on the child factorizations for primes larger than r, bounded after division by log p, and the extra source occurrence at r is confined to a fixed label. The exact recurrence outside that finite set has the factor \(\log D(p)/\log p=1+O(1/(p\log p))\), negligible in the Round 21 harmonic-comparison argument. The boundedness follows also from the path formula: the probability of a specific occurrence at r is \((\log r/\log p)\prod\log a/\log D(a)\) over its ancestors. All ancestors are larger than r and increase at least geometrically in reverse order. Consequently on each such path the product is
\(1+O(1/(r\log r))\) as \(r\to\infty\), uniformly over roots and path lengths. Hence
\[
 \rho(r)=c_r\log r\big(1+O(1/(r\log r))\big).                     \tag{3}
\]

For a fixed cut Y let \(B_p(Y)\) be the *ordinary log mass*, not the probability mass, of the complete first-passage frontier of the tree:
\[
 B_p(Y)=\frac1{\log p}
        \sum_{\text{actual first-exit occurrences }v}\log v .
\]
The cut includes terminals above Y as always-stopped vertices. Each path prefix ending at the frontier has all nonterminal ancestors above Y, so its log-mass factor differs from its true probability by \(1+O(1/(Y\log Y))\), uniformly in the actual prefix. The true probabilities sum to one. Thus
\[
 B_p(Y)=1+O(1/(Y\log Y))                                           \tag{4}
\]
for all large Y and every p. The limiting mean \(B(Y)=\lim_{X\to\infty}\mathbb E_{\nu_X}B_p(Y)\) exists by the Round 21 harmonic argument, for the bounded normalized frontier log-mass reward. More explicitly \(B_p(Y)\) is one on the stopped vertices, and off them satisfies the size-biased recurrence with the extra factor \(\log D(p)/\log p\), again negligible. Thus (4) holds for \(B(Y)\).

Let \(B(q^-)\) mean the same cutoff just below the prime q, with no intervening prime label. If \(q\notin E\), exactly the occurrences of q newly cease to be stopped and are replaced by their actual children; all those children are smaller than q. If \(q\in E\), none cease being stopped. This gives the exact signed jump
\[
 B(q^-)-B(q)=
 \begin{cases}
 c_q\log(D(q)/q),&q\notin E,\\
 0,&q\in E .
 \end{cases}                                                     \tag{5}
\]
The sign of the nonterminal jump is opposite to \(e(q)\), since the true arithmetic complement differs by the fixed signed amount two.

There is also an absolute tail bound, not merely the signed deviation in (4):
\[
 \sum_{\substack{q>Y\\q\notin E}}c_q\,|\log(D(q)/q)|
                           \ll 1/(Y\log Y).                      \tag{6}
\]
For a finite root, divide the total absolute log changes of all internal occurrences above Y by log p. Each occurrence term is its path-prefix probability, up to a uniformly bounded factor, times \(|\log(D(q)/q)|/\log q\). On a single path the sum of these terms above Y is \(O(1/(Y\log Y))\), by geometric descent. The bound therefore holds uniformly over finite roots. Passing to the finite subsets of occurrences using their limiting mean coefficients and then increasing those subsets proves (6). In particular the high-cut sums in (5) converge absolutely. When E is finite the total terminal log mass identity is
\[
 \sum_{t\in E} c_t\log t
   =1+\sum_{q\notin E}c_q\log(D(q)/q),                            \tag{7}
\]
by the finite-cut telescoping and (4), (6). No interchange of an unbounded signed series was necessary.

## 3. A two-sided positive variation specific to the gap-two complement

The rare-tag argument of [Round 23, terminal-weight-and-coverage, (1)](../round-23/terminal-weight-and-coverage.md) supplies a uniform lower for the limiting chance to hit an existing marked prime, not just a genuine terminal. To check the extension, mark the occurring label r and stop the reward there. Its starting value at r is 1, its normalized count is \(N(p)=\log p\,\Pr_p(\text{visit }r)\le\log p\), and for all roots above \(2r+2\) it obeys exactly the recurrence used for a marked terminal there. Terminal pairs disjoint from r give zero, and any exceptional root at r or its partner is below that bound. The harmonic limit is precisely \(\rho(r)\). The anchor mass is \(m=\log r/r\). The delayed-positive-growth proof, including the scale chosen to absorb its additive comparison error, therefore gives for every fixed \(\varepsilon>0\)
\[
 \rho(r)\gg_\varepsilon (\log r/r)^{1+\varepsilon},
\]
uniformly in the actual r. Using (3), for every nonterminal prime q we obtain
\[
 |B(q^-)-B(q)|
   \gg_\varepsilon \frac{(\log q)^\varepsilon}{q^{2+\varepsilon}}. \tag{8}
\]
This lower uses the real fixed displacement two, not just strict descent.

On a dyad \([Y,2Y]\) the nonterminal primes in each of the two sign progressions modulo six have cardinality \(\asymp Y/\log Y\), by the PNT in those fixed progressions and the elementary twin upper sieve. Hence summing the **positive** and **negative** jumps separately in (5), each of their total magnitudes is at least
\[
 \gg_\varepsilon Y^{-1-\varepsilon}(\log Y)^{\varepsilon-1}.      \tag{9}
\]
This is a genuine two-direction variation of one and the same prime-indexed arithmetic flux, even under finite twins. It is absent from the usual Pratt control \(p\mapsto p-1\), in which every nonterminal expansion contributes a strictly negative log change and the corresponding cutoff flux is monotone. Mere strict descent of prime labels would not imply (9).

The two large signed contributions in (9) remain compatible with the small absolute tail (6); neither sign need dominate. In particular no positive *new-terminal* mass has been inferred. The zero jump at a true terminal in (5) is not being counted as a detected zero of a numerical approximation. To certify a zero using the sign-free lower (8) at a specified high prime would require absolute accuracy strictly better than \(q^{-2-\varepsilon}(\log q)^\varepsilon\) on that prime-indexed increment. The geometric high-cut control is only of order \(1/(Y\log Y)\), and the existing absolute total-variation bound on the whole entrance law does not give that prime-index resolution. Relative sign-resolved control of these actual occurrence fluxes, or an independent strict bound on the terminal projection in (7), is still missing.

Thus this is a signed arithmetic-flow distinction from the finite Pratt example and an explicit resolution limitation, not an argument declaring all existing directions exhausted or the literal twin boundary enlarged.

## 4. Batch marking sharpens the genuine two-sign variation to a logarithmic gap

There is a stronger use of the same positive input, with no need to sum the weaker single-label bounds (8). Let \(T_\pm\) be all nonterminal primes in \([Y,2Y]\) of a fixed one of the two signs. Every actual branch can visit at most one member of \(T_\pm\), since nonterminal children are at most \((p+2)/5\). Thus the exact first-hit probability of this set has limiting mass \(\sum_{q\in T_\pm}\rho(q)\); this is not an approximation by independent tag visits. The anchor of the uniform marked-set estimate of Round 23 is
\[
 m_{T_\pm}=\sum_{q\in T_\pm}\log q/q\asymp1
\]
by the PNT in the sign progression and the twin upper sieve. Applying the same delayed positive subsolution to the first-hit reward of \(T_\pm\) is valid just as for a single nonterminal mark: the anchor reward is 1 at each mark, the size bound and the recurrence beyond \(4Y+2\) are unchanged. It gives
\[
 \sum_{q\in T_\pm}\rho(q)\gg 1/\log Y.                           \tag{10}
\]
In fact the dyadic anchor permits a nearly relative lower: in the proof of Round 23's terminal-weight-and-coverage (4)--(5), choose the same fixed near-end exponent \(\alpha<1\) and \(L_0=\log(2Y)+3(\log(2Y))^\alpha\), rather than a large constant times \(\log(2Y)\). The delayed argument at \(L_0+\log2\) exceeds \(\log(2Y)\); the additive error is absorbed uniformly because the anchor \(m_{T_\pm}\gg1\). With the same \(V(s)=s\exp(Ks^{-\beta})\), \(\beta>0\), the initial subsolution coefficient \(m_{T_\pm}/V(L_0+\log2)\) is \((1-o(1))m_{T_\pm}/\log Y\). This proves the corresponding nearly relative lower without asserting a matching upper.

Conversely a visit to any q in the dyad \([Y,2Y]\) is necessarily the first exit below \(2Y\), since its parent is larger than \(2Y\) and the path descends. Hence
\[
 \sum_{Y\le q\le2Y}\rho(q)=\lambda_{2Y}([Y,2Y])
      \ll_\eta(\log Y)^{-b}
\]
by the complete Round 21 threshold law (the comparison mass here is only \(O(1/\log Y)\)). Together with (3) and \(|\log(D(q)/q)|\asymp1/Y\), (10) gives a sharper dyadic two-direction flux estimate:
\[
 \boxed{\quad
 \frac{c}{Y(\log Y)^2}\ \le\
 \sum_{q\in T_\pm}|B(q^-)-B(q)|
 \ \le\ \frac{C_\eta}{Y(\log Y)^{1+b}}\quad }                    \tag{11}
\]
for each sign separately. Summing the upper geometrically over higher dyads also sharpens the absolute tail in (6) to \(O_\eta(1/[Y(\log Y)^{1+b}])\). Neither the nearly relative lower of (10) nor (11) gives the signed excess of one variation over the other, or resolves the zero jump at an individual high prime. The target dyadic occupation mass is of order \(1/\log Y\), smaller than the current absolute entrance error \(O((\log Y)^{-b})\). The new two-sided supply is therefore compatible with finite terminals; its logarithmic relative-accuracy gap remains an actual missing estimate.
