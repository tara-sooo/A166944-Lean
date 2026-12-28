# First passage on the actual shifted-prime genealogy

This is a paper argument, using [Scott D. Hughes, arXiv:2612.15815v1, Theorem 3](https://arxiv.org/html/2612.15815v1#S1.Thmthm3) as an external preprint theorem, not an independent verification of that theorem or a Lean certification. It uses neither the twin prime conjecture nor the Collatz conjecture. The passage law below concerns the actual labelled prime at the stopping time, not merely its size. It is uniform in the number of transitions traversed and does not discard unfavourable paths.

## The kernel and the two stopping laws

For primes p>3 let e(p) in {1,-1} represent p modulo 6 and D(p)=p-2e(p). The terminal set E consists of the two endpoints of each genuine twin pair above 3. At a nonterminal, choose a prime q with the actual probabilities
\[
       K(p,q)=v_q(D(p))\,\log q/\log D(p).
\]
We use the same formula on terminal rows only when defining a one-step operator; it then swaps the two primes of the pair. The stopped process instead stops upon its first terminal. Every nonterminal child is at most (p+2)/5, so all such stopped paths are finite. The randomness is solely the explicit size-biased selection among actual children. This is not a theorem about the deterministic least-factor process.

Write \(\nu_X(p)=(\log p)\mathbf1_{X<p\le2X}/\sum_{X<r\le2X}\log r\), and let
\[
  m_Y=\sum_{3<q\le Y}\log q/q=\log Y+O(1),\qquad
  \pi_Y(q)=\frac{\log q}{q m_Y}\mathbf1_{3<q\le Y},
\]
where all indices are prime. Changing the log-weighted starting law to uniform primes in the dyad costs \(O(1/\log X)\) in total variation.

**Theorem.** Fix \(0<\eta<1/2\), and write \(b=1/2-\eta\).

1. Starting with \(\nu_X\), take **one** actual K step. Its law differs from \(\pi_X\) in total variation by \(O_\eta((\log X)^{-b})\).
2. Start in the same dyad, \(X\ge Y\). Stop at the first label at most \(Y\), or at the first terminal above \(Y\), whichever comes first. On the full space of labelled primes, this stopping law differs from \(\pi_Y\) by \(O_\eta((\log Y)^{-b})\), uniformly over all \(X\ge Y\) as \(Y\) tends to infinity. In particular a premature high terminal has probability at most this error. There is no independent choice of a new parent at later scales.
3. If instead one always continues to the first actual terminal, the terminal law tends in total variation, at rate \(O_\eta((\log X)^{-b})\), to a probability \(\lambda\) on E. Every individual actual terminal has strictly positive limiting mass. In particular almost all the *probability mass* can be caught by a finite set of endpoints independent of the root scale, even if there are infinitely many endpoints. This is not a finiteness assertion.
4. For each fixed terminal t the mean number of occurrences of the literal leaf t in the full factor tree is \(c_t\log X+O_\eta((\log X)^{1/2+\eta})\), with \(c_t>0\) (the constant for counts need not equal \(\lambda(t)\)). This mean counts repeated leaves with multiplicity, not distinct primes or independent exits.

## 1. Uniform one-step comparison for all tests on the prime labels

For any real numbers \(|u_q|\le1\) put \(L=\log X,\ H=\log L\), and
\[
 G_X(n)=L^{-1}\sum_{q>3}v_q(n)\log q\,u_q,\qquad
 S_u(X)=\sum_{3<q\le X}(\log q)u_q/q .
\]
This function is completely additive and \(|G_X(n)|\le2\) for the required \(n\le2X+2\). Fix a smooth compactly supported function \(\psi\) equal to the identity on \([-2,2]\). Fourier inversion writes \(G_X\) there as an integral of the completely multiplicative, modulus-one functions \(\exp(itG_X)\) with a fixed absolutely integrable coefficient. **There is no differentiation of an error term.** Select \(D(p)\equiv-e\bmod6\) using the two Dirichlet characters mod 6; then \(p=D(p)+2e\equiv e\bmod6\). For integers in the model use the same selection. Choose \(w=(2L)^{B_0+1}\), admissible simultaneously for every endpoint \(z\in[X,2X]\) of a partial dyad in Hughes's Theorem 3, with \(B_0\) enlarged to be positive if necessary. For \(g(s)=1\) or \(1/s\) on \([1,2]\), partial summation in that endpoint gives
\[
 \begin{split}
 X^{-1}\sum_{X<p\le2X}\log p\,g(p/X)\,G_X(D(p))
  &=X^{-1}\sum_{e=\pm1}\sum_{\substack{X<n\le2X\\n\equiv e\ (6)}}
       \Lambda_w(n)g(n/X)G_X(n-2e)+O_\eta(L^{-b}),\\
 \Lambda_w(n)&=\prod_{\ell\le w}(1-1/\ell)^{-1}
                \mathbf1_{(\prod_{\ell\le w}\ell,n)=1}.
 \end{split}                                                     \tag{1}
\]
All error constants are independent of the infinitely many choices of \(u\) and the partial dyad. In particular future actual hitting probabilities, which may depend on \(X,Y\), are permitted label tests. No congruence of n inferred from a different path is inserted.

Here is a direct elementary evaluation of the model. First discard prime powers \(q^k,\ k\ge2\), costing \(O(H/L)\) in (1): sum \(\log q(X/q^k+1)\) over \(q^k\le3X\), and use \(\Lambda_w\ll H\). For primes \(q\le X\exp(-H^4)\), write \(n-2e=qa\) and take the appropriate unit class of \(a\bmod6\). The progression has length of order \(X/q\ge\exp(H^4)\). At \(\ell\le w\), \(\ell>3\), there is one excluded \(a\)-class unless \(\ell=q\), in which case \(n\equiv2e\) is already a unit. Truncate inclusion-exclusion above and below at consecutive degrees of order \(H^2\). The expected number of exclusions is \(O(\log\log w+1)\), so the relative tails are smaller than \(L^{-A}\) for any fixed A; the raw total rounding \(w^{O(H^2)}=\exp(O(H^3))\) is negligible. These are absolute estimates for partial intervals, hence also for either bounded variation weight \(g\). The sifting normalizer cancels the Euler factors; the density coefficient per sign is exactly \(1/(2q)\) for \(q>w\), and \(1/(2(q-1))\) for \(q\le w\). Indeed \(2\) and \(3\) are automatically passed in the unit class, contributing \(3/6=1/2\). The difference between \(1/(q-1)\) and \(1/q\) costs \(O(1/L)\). For the remaining primes write \(a\le3\exp(H^4)\); the prime q is in an interval of size \(O(X/a)\), and there are \(O(X/(a L))\) candidates by the elementary prime upper bound. Even using \(\Lambda_w\ll H\), the entire tail in the normalized model costs \(O(H^5/L)\). Its harmonic comparison costs \(O((1+H^4)/L)\) by Mertens for primes. Further, replacing \(G_X(D(p))\) by \((Ku)(p)\) costs \(O(1/L)\), since \(\log D(p)=L+O(1)\) in the dyad. We obtain simultaneously
\[
 X^{-1}\sum_{X<p\le2X}\log p\,g(p/X)\,(Ku)(p)
 =\left(\int_1^2 g(s)\,ds\right)\frac{S_u(X)}{L}
       +O_\eta(L^{-b}).                                          \tag{2}
\]
Taking \(g=1\), the PNT and \(m_X=L+O(1)\) imply conclusion 1. The rate is an absolute rate, not relative accuracy on individual rare atoms.

## 2. Propagating the estimate to the first threshold without iterating an assumed mixing law

For a reward \(|f|\le1\) on the stopped labels, let \(u_p\) be its actual conditional expectation starting at p. On \(p\le Y\) and on terminal \(p>Y\), \(u_p=f(p)\); on other p it solves \(u_p=(Ku)(p)\). For \(X\ge Y\) we may replace \(Ku\) by \(u\) in (2) with error \(O(1/L)\): the exceptional roots are genuine twin endpoints and the elementary two-linear-form upper sieve counts \(O(X/L^2)\) of them. The statement for unlimited descent to a true terminal has the same proof with no cutoff Y. For a completely arbitrary function on the terminal set we do **not** assert an individual root convergence.

Use \(g(s)=1/s\) to get, uniformly in the (possibly moving) boundary values,
\[
 S_u(2X)-S_u(X)=\frac{\log2}{L}S_u(X)+O_\eta(L^{-b}),\qquad
 \frac{S_u(2X)}{\log(2X)}-\frac{S_u(X)}{\log X}
                   =O_\eta(L^{-1-b}).                            \tag{3}
\]
The error is summable over the dyads above Y, with sum \(O_\eta((\log Y)^{-b})\), independent of their number. A remaining fraction of one dyad costs \(O(1/\log Y)\) since \(\sum_{Z<q\le2Z}\log q/q=O(1)\). At the bottom,
\(S_u(Y)/\log Y=(m_Y/\log Y)\int f\,d\pi_Y\).
At the top (2) with \(g=1\) gives the actual expected stopped reward. The bounds are uniform in f, proving conclusion 2 on the entire labelled space. For instance \(\log Q_{\rm exit}/\log Y\) on nonpremature exits tends to uniform on \([0,1]\), by the PNT; this scalar consequence is strictly weaker than the total variation statement on actual primes.

For unlimited descent (3) gives a uniform Cauchy bound over all large initial scales. Completeness of \(\ell^1\) on the countable terminal set gives the actual probability limit in conclusion 3, not just a finitely additive functional; (2) transfers the same rate to the starting dyads. In measure terms \(\lambda\) is the limit of the first-terminal law under the harmonic prime input \(\pi_Y\). No mass escapes to infinity in this limit.

## 3. Each existing endpoint has positive limiting mass

For clarity we give the short conventional positive bootstrapping argument; it does not require a known asymptotic for twin primes or an assertion that each endpoint is common at the root scale. For a fixed endpoint t, let \(N_t(p)\) count its literal occurrences, stopping separately at each endpoint (one at t itself, zero at all other terminal roots). The total leaves are \(O(\log p)\): there are at most (leaves minus one) nonterminal vertices, each costs \(|\log p-\log D(p)|\le\log(7/5)<\log5\), while every leaf costs at least \(\log5\). Thus \(0\le N_t(q)\le C\log q\). Take any fixed \(d<1/2\). Bombieri--Vinogradov on the two unit progressions modulo \(6q\), with the dyadic weight \(X/p\) by partial summation, gives for all large X
\[
 \sum_{X<p\le2X}\frac{N_t(p)}p
 \ \ge\ \frac{\log2}{L}(1-O(1/L))\sum_{q\le X^d}\frac{N_t(q)}q
               -O_A(L^{-A}).                                    \tag{4}
\]
Multiplicities are only discarded downwards. Any root D(p) divisible by \(q\le X^d\) is nonterminal in the dyad. The expected density coefficient \(1/(q-1)\) from the two signs dominates \(1/q\). The \(O(L)\) test coefficients are paid by increasing the fixed power in BV.

Write \(S^t(Y)=\sum_{q\le Y}N_t(q)/q\). For every fixed \(\alpha<1\) with \(\alpha<d^\alpha\), (4) implies \(S^t(Y)\gg_t(\log Y)^\alpha\). One direct dyadic induction: for \(T_j=2^jT_0\), the earlier dyad just below \(T_j^d\) has log within a fixed constant of \(d\log T_j\). The required increase of \(c(\log T_j)^\alpha\) in one dyad is at most \(c\alpha(\log2)(\log T_j)^{\alpha-1}\); its strict margin against \(c d^\alpha\) pays rounding and relative loss. To avoid any dependence on a vanishing base constant, first absorb the absolute error into a fixed relative loss using \(S^t(X^d)\ge1/t\) beyond a t-dependent scale. Choose the induction constant small enough for the initial compact interval. For example \(d=0.49,\alpha=0.59\) work. This reuses the sub-half-scale idea of [Round 02 §2](../round-02/PRIME-RELATION-HEIGHT-WITNESSES.md); no inference from an unoriented pair to individual endpoints is needed.

The chance of a specified terminal occurrence on a path is
\[
 \frac{\log t}{\log p}
    \prod_{\text{nonterminal ancestors }r}\frac{\log r}{\log D(r)} .
\]
Here repeated children are counted as distinct occurrences; summing gives the aggregate probability. The product and its inverse are bounded by absolute constants: the log of each factor is \(O(1/(r\log r))\), and the nonterminal ancestors increase at least geometrically in reverse order. Therefore \(u_p=\Pr_p(\text{stop at }t)\asymp(\log t)N_t(p)/\log p\). If \(\lambda(t)=0\), (3) would give \(S^t(Y)\ll_t(\log Y)^{1/2+\eta}\), contrary to (4), taking for example \(\eta=0.03\). This proves full support.

Finally \(u'_p=N_t(p)/\log p\) is uniformly bounded and satisfies
\(u'_p=(\log D(p)/\log p)(Ku')(p)\) at nonterminals. The multiplicative factor is \(1+O(1/(p\log p))\), negligible in (2)--(3). This gives the limit and the error in conclusion 4, with the same positivity argument. The corresponding asymptotic for the number summed over the dyad follows by the PNT and \(\log p=L+O(1)\). Such constants describe attraction to already present endpoints. No lower bound for the mass **outside every finite endpoint list** is supplied by this argument.

