# Resolving true returns: the marginal scale and the fixed-shift Fourier test

These are two separate estimates for the accuracy an actual prime-pair argument would need. Neither establishes a lower bound on the number of pairs.

## 1. A visible missing interval in the first-step distribution

Use the full prime genealogy. For \(p>3\) prime let \(e(p)=\pm1\) represent \(p\bmod 6\), \(D(p)=p-2e(p)\), and
\[
 K(p,q)=v_q(D(p))\log q/\log D(p).
\]
A terminal row goes to its actual twin partner. Put \(\Theta_X=\sum_{X<p\le2X}\log p\), \(\nu_X(p)=\log p/\Theta_X\) in that dyad, \(\mu_X=\nu_XK\), and \(\pi_X(q)=(\log q/q)/m_X\) on \(3<q\le X\), \(m_X=\sum_{3<q\le X}\log q/q\). Denote by \(\mathrm{End}_X\) the \(\nu_X\)-mass of terminal rows (both orientations). In the convention \(d_{\rm TV}=\sup_A|\mu(A)-\pi(A)|\),
\[
 d_{\rm TV}(\mu_X,\pi_X)\ge
 \max\{(\log(5/2)+o(1))/\log X,\ \mathrm{End}_X-O((\log X)/X)\}.       \tag{1}
\]
Indeed a nonterminal child is at most \((2X+2)/5\) since its cofactor is at least 5. A terminal child is \(>X-2\). No child lies in \(I=((2X+2)/5,X-2]\), but \(\pi_X(I)=(\log(5/2)+o(1))/\log X\) by the PNT on a fixed-ratio interval. Conversely \(\pi_X((X,\infty))=0\); the actual mass there is \(\mathrm{End}_X\), up to the at most two boundary rows. The two discrepancies have opposite signs, so (1) uses a maximum, not their sum. For any fixed \(c>0\), an actual child \(q\ge cX\) satisfies \(D(p)=a q\) with \(a\le(2X+2)/(cX)\); \(a=1\) is the return, all others require two genuine primes \(q,aq+2e\) for a cofactor \(a\ge5\).

There is also a quantitative contrast on the lower band. Fix \(0<\theta<\sigma<1/2\). For every fixed \(B>0\), with \(c_X=(\operatorname{li}(2X)-\operatorname{li}(X))/\Theta_X\),
\[
 \sum_{3<q\le X^\theta}\left|\mu_X(q)
           -c_X(\log q)\frac{q}{(q-1)^2}\right|\ll_{\theta,\sigma,B}(\log X)^{-B}.   \tag{2}
\]
In the definition of \(\mu_X\), first replace \(\log p/\log D(p)\) by 1; its relative error is \(O(1/(X\log X))\). For each \(q^j\le X^\sigma\), the two allowed signs of \(p\) give two reduced classes modulo \(6q^j\). Bombieri–Vinogradov and partial summation apply simultaneously in this fixed sub-half-power range; the extra \(\log q\) is absorbed by log savings. The total cost from \(q\le X^\theta\), \(q^j>X^\sigma\), \(q^j\le 2X+2\) is \(O(X^{\theta-\sigma}(\log X)^C)\) by integer counts \(O(X/q^j+1)\); the omitted model tails have the same power saving. Finally \(\sum_{j\ge1}1/\varphi(q^j)=q/(q-1)^2\). In particular the restriction of \(\mu_X-\pi_X\) to this band has \(\ell^1\) norm \(O_\theta(1/\log X)\), using \(c_X=(\log X)^{-1}+O((\log X)^{-2})\) and \(\sum_{q>3}(\log q)/q^2<\infty\).

As a check on inference, construct an *abstract* probability law by keeping \(\mu_X\) exactly on this low band and putting all remaining mass proportional to \(\pi_X\) on \(X^\theta<q\le (2X+2)/5\). This law has no overflow and is still within \(O_\theta(1/\log X)\) in TV of \(\pi_X\), by (2) and the PNT on the removed upper band. It is not asserted to be an actual genealogy. The point is that even exact low-band marginals plus absolute transport accuracy on this scale do not force overflow. The real [Round 21 first-passage theorem](../round-21/whole-first-passage.md) is a stronger dynamical statement in other respects, but its \(O_\eta((\log X)^{-1/2+\eta})\) one-step accuracy cannot by itself answer this endpoint question.

## 2. Why a Fourier supremum bound alone does not pay for the critical derivative filter

Use \(g_z\) from [the derivative calculation](derivative-subpower-and-critical-window.md), \(z=\sqrt X/(\log X)^a\) with fixed \(a\ge0\), \(e(t)=\exp(2\pi i t)\), and normalized Haar measure on \(\mathbb R/\mathbb Z\). For
\[
        G(\alpha)=\sum_{X<n\le2X}g_z(n)e(n\alpha)
 \quad\text{one has}\quad \|G\|_1\gg_a\sqrt X/\log X.                     \tag{3}
\]
The proof concerns an actual deterministic test function; it assumes no twin primes.

Let \(Q=\lfloor\sqrt X\rfloor\). There are \(\gg Q\) squarefree \(m\in[Q/2,Q]\) all of whose prime divisors are \(\le X^{0.31}\). To see this, choose a prime \(u\in[X^{0.20},X^{0.24}]\), then choose squarefree \(s\in[Q/(2u),Q/u]\) coprime to \(u\) and put \(m=us\). A fixed positive proportion of each such interval works, uniformly by the squarefree asymptotic, and \(s\le X^{0.30}\). The reciprocal sum of the \(u\)'s is bounded below, and one \(m\) cannot have three of them. Also \(\sum_{X<n\le2X}g_z(n)\gg X/\log X\) just by the true *single* primes \(n\).

For each such \(m\), summing \(G(b/m)\) over reduced residues \(b\) yields the Ramanujan sum expression \(\sum_n g_z(n)c_m(n)\). If \((n,m)=1\) then \(c_m(n)=\mu(m)=\pm1\). Otherwise \(g_z(n)\le\exp(-X^{0.18})\) for sufficiently large \(X\), even after the fixed log-power adjustment, and \(|c_m(n)|\le m\). Consequently \(\sum_{b\bmod m}^{*}|G(b/m)|\gg X/\log X\), uniformly. The reduced fractions for different \(m\)'s are distinct and \(1/Q^2\)-separated on the circle. Average \(|G|\) over disjoint arcs of length \(1/(5X)\) about them; the point-to-average error at a centre is at most the integral of \(|G'|\) on that arc. Their total is thus at most \(5X\|G\|_1+\|G'\|_1\ll X\|G\|_1\) by the trigonometric Bernstein inequality. Alternatively convolve with the derivative of a smooth reproducing kernel equal to 1 in frequency on \([0,2X]\), whose \(L^1\) derivative norm is \(O(X)\). This proves (3). Translating the argument by 2 in the fixed shift only modulates the Fourier sum and changes \(O(1)\) endpoint terms.

As a concrete comparison, [Grimmelt–Teräväinen, *The exceptional set in Goldbach's problem with two Chen primes*, v2, Theorem 1.2](https://arxiv.org/html/2508.16400v2#S1.Thmtheorem1.2) bounds the Fourier supremum of the difference between \(\Lambda\) and a Cramér model on \(N/2<n\le N\), **after subtracting the specified remainder \(E\)** and under its stated no-exceptional-zero hypothesis. The bound is \(O(N R^{-1/3})\) for \(\exp(\sqrt{\log N})\le R^{40}\le P\le N^{1/5}\). The authors note a GRH variant without \(E\). Even setting \(E\) aside, \(R\le N^{1/200}\); the best numerical order from this displayed bound is \(N^{1-1/600}\). To deduce \(o(X/\log X)\) in the unnormalized, single-fixed-shift pairing with \(G\) solely via a uniform error times \(\|G\|_1\), (3) would require the uniform bound to be \(o(\sqrt X)\) or better. The cited bound does not provide that guarantee. This does **not** lower-bound the actual signed correlation error, exclude cancellation using its phases, or contradict the authors' almost-all additive theorem about sums of Chen primes. The unresolved issue remains the same fixed shift on the true prime population.
