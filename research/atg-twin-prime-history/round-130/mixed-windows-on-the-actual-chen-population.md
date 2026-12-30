# The moving mixed window on the same rare Chen population

Use the actual sequence of [R129](../round-129/mixed-basin-terminal-window-laws.md): \(B(n)=1\) when an ordinary positive Collatz orbit reaches 1, \(D(n)=1\) when \(n+1\) has a prime divisor \(t>3\) with \(t+2\) prime, and \(S=BD\). Write \(\mathscr L\) for these actual lower twin endpoints, \(\theta=1-\prod_{t\in\mathscr L}(1-1/t)\). Put \(L=\log x,\ H=\Pi_2 x/L,\ L_2=\log(2L)\). For \(T=D\) or \(S\) let \(A_{k,T}(n)=k^{-1}\sum_{0\le j<k}T(n+j)\).

Fix \(0<\eta<1/4\) and \(C<\infty\). On the half-slab \(x/2\le n\le x-2\), allow **any** nonnegative weight
\[
  G(n)\le C L\,1_{\{P^-(n),P^-(n+2)>x^\eta\}}.                    \tag{1}
\]
It may depend arbitrarily on factors, their true partner, the orbit, any history, or the chosen window. There is no asserted density lower for an arbitrary subfamily. Statements below normalize by the original \(H\), not by its unknown submass.

**Moving-\(k\) theorem.** For every integer \(3\le k\le x\), with constants depending only on \(\eta,C\),
\[
 \frac1H\sum G\,|A_{k,D}-\theta|
   \ll \frac1{\log\log(3k)}+\frac{L_2^{O(1)}}{L}.                    \tag{2}
\]
In particular, on *any* diverging length, \(\sum G(A_{k,S}-\theta)_+=o(H)\). For \(A_{k,S}\) we have the more precise two-sided comparison
\[
 \frac1H\sum G\,|A_{k,S}(n)-\theta B(n)|
 \ll \frac1{\log\log(3k)}+\frac{L_2^{O(1)}}{L}
                    +\frac{1+\log k}{\sqrt L}.                      \tag{3}
\]
Thus (3) tends to zero for \(k\to\infty,\ \log k=o(\sqrt{\log x})\). This is neither pointwise over locations nor normalized by a conjectural twin count. In R124 all squarefree allowed parents have degree at most \(1/\delta\), \(\delta=1/3650\), and both true partner types are \(x^{.01}\)-rough. Every literal coefficient \(W',W''\) on \(\mathcal D\), its two signs separately, the true closed rows, and every degree cutoff therefore have absolute value bounded by (1) with \(\eta=\delta\) and some fixed \(C\). The constants can be large but are independent of \(x\). Both orientations can use the same base \(n\); starting a bounded average at \(n+2\) instead changes it by at most \(2/k\). In particular the estimates also apply on the [proved necessary positive six-to-thirty-seven-factor population](../round-129/where-positive-compensation-must-live.md). The rough-mask replacement for unrestricted \(R\) has the separate prior error and is not silently absorbed.

## 1. Four actual linear tests rather than conditional independence

We give uniform upper-sieve details. In an interval of length \(U\gg x^{1/4}\), for \(d=1,2,4\) integral affine forms, suppose outside the prime divisors of a nonzero integer \(\Delta\) and the fixed primes up to 5 their product vanishes in exactly \(d\) classes modulo each prime. To upper-bound the number for which all the specified small primes are avoided, sieve only the remaining primes up to \(Z=x^\nu\), \(\nu>0\) fixed and smaller than \(\min(\eta/10,1/100)\). The usual Selberg square gives
\[
 \ll_{d,\nu} \frac{U}{(\log x)^d}
                 \prod_{\substack{p\mid\Delta\\p>5}}(1-d/p)^{-1}
               +O(Z^2(\log x)^{O_d(1)}).                             \tag{4}
\]
Indeed on a squarefree modulus \(b=[e,f]\) of odd permitted primes its remainder is \(O(d^{\omega(b)})\) by ordinary interval counting. The Euler mass for sieve divisors \(e\le Z\) is bounded below already by using the full product at primes \(\le Z^{1/(10d)}\) and keeping \(e\le Z\): in that finite product the mean of \(\log e\) is at most \((1/5)\log Z\) for large \(x\). Markov's inequality and Mertens give the displayed main bound. The elementary Selberg coefficient bound \(|\lambda_e|\le\prod_{p\mid e}(1-d/p)^{-1}\ll(\log x)^{O_d(1)}\) and \(\sum_{e\le Z}d^{\omega(e)}\ll_d Z(1+\log Z)^{d-1}\) give the error. At \(|\Delta|\le O(x^{C_0})\) the product of bad-local factors in (4) is \(\ll_{d,C_0} L_2^{O_d(1)}\): split at \(L\), using Mertens below and \(\omega(\Delta)\ll\log x\) above. Removing a single odd prime costs only an absolute factor. We use no equation demanding all the rough forms themselves be prime.

For fixed \(1\le h\le k\le x\), count rough \(n,n+2\) such that \(n+h\) is divisible by an actual \(t\in\mathscr L,\ t>Y\). First \(Y<t\le x^{1/4}\): put \(n+h=tu\). Both forms \(t u-h,t u-h+2\) are rough, with the variable \(u\) ranging over an interval of length \(\asymp x/t\). Outside \(2,t\) there are two distinct roots; we may omit \(t\) completely even in an exceptional residue. Bound (4) is \(O_\eta(x/(tL^2))\), including rounding, independently of \(h,t\). The classical two-prime upper sieve gives \(\pi_{\mathscr L}(v)\ll v/\log^2(2v)\); partial summation gives \(\sum_{t>Y}1/t\ll1/\log(2Y)\). Thus this range costs \(\ll_\eta x/(L^2\log(2Y))\).

If \(t>x^{1/4}\), set \(a=(n+h)/t\le2x^{3/4}\). At \(h\ne2\) the four forms in the variable \(t\) are
\[
                    t,\quad t+2,\quad at-h,\quad at-h+2.
\]
The first two are genuinely prime; the last two are only required to be rough. The four roots are distinct outside primes dividing \(\Delta=2a h(h-2)(2a+h)(2a+h-2)\). It is nonzero for all positive integers \(a,h\) under the stated exclusion, and \(O(x^5)\) here. Use (4) in the full \(t\)-interval furnished by \(x/2\le at-h\le x-2\), which has length \(\asymp x/a\gg x^{1/4}\); enlarging it before the positive upper sieve does not assert primality of small values. The four forms on the counted rows avoid every permitted prime up to \(Z\). Summation over \(a\) gives
\[
                \ll_\eta x L_2^{O(1)}/L^3 .
\]
At the one exceptional shift \(h=2\) simply use \(\#\{n:n,n+2\text{ rough}\}\ll_\eta x/L^2\), by (4). This costs \(O_\eta(1/k)\) after taking the window average and normalizing as in (2).

## 2. Finite mask, true tail, and absolute natural scale

Take \(Y=\max(5,\log(3k))\), below \(x^{1/4}\) for large \(x\). Let \(Q_Y=\prod_{t\le Y,\ t\in\mathscr L}t\), and define \(D_Y,\theta_Y\) by restricting to those genuinely known-to-exist labels (no new label is postulated). The period-\(Q_Y\) mask has density \(\theta_Y\) exactly. The above twin upper implies \(\log Q_Y\ll Y/\log Y\), so \(Q_Y/k\le k^{-1/2}\) for all sufficiently large \(k\). For any starting point
\[
 |A_{k,D_Y}-\theta_Y|\le Q_Y/k,\qquad
 0\le\theta-\theta_Y\le\sum_{t>Y}1/t .
\]
The difference \(A_{k,D}-A_{k,D_Y}\) is nonnegative. Average the two ranges of §1 over \(h=j+1\); only then use (1) on the actual common rough sites. The normalization is \(L(x/L^2)/H=1/\Pi_2\), a fixed constant. This proves (2). An all-one or fixed-positive-excess window centered on a positive fraction of the original signed mass is ruled out at every diverging length. Individual exceptional windows required by infinite twins may still exist, and on shorter subfamilies of negligible mass (2) says nothing relative to their own scale.

## 3. Recovering the ordinary basin on the same rows

Here use the existing finite affine **paper** repair estimate [R85 (7)](../round-85/conditional-cylinder-pair-repair-and-relative-prime-transfer.md) or just its case \(c=1\), also in [R87 §2](../round-87/affine-orbit-group-and-sharp-repair-entropy.md). We give an independent uniform-in-offset deduction from that fixed case. For \(s=\lfloor\frac15\log_2 x\rfloor\), at most \(O(2^s/\sqrt{s})\) residues \(z\bmod 2^s\) fail to give a true affine joining certificate of \(z,z+1\) by time \(s\). On every other class any exact orbit invariant \(f\) has \(f(z)=f(z+1)\) on all its positive representatives. No hypothesis on whether the Collatz conjecture is true is used.

In a residue \(n=c\bmod Q\), \(Q=2^a\le x^{1/3}\), the number of rough \(n,n+2\) is \(O_\eta(x/(Q L^2))\), uniformly even if the odd values only are retained. Indeed in the free parameter the odd sieve sees the same two distinct roots at each odd prime; the interval has length \(\gg x^{2/3}\). Similarly an individual true prime \(n\) has the upper \(O(x/(Q L))\) on the dyad, using one form.

For a fixed integer shift \(|j|\le k\) and \(v=n\) or \(n+j\), descend to \(\lfloor v/2^r\rfloor\), \(r=\lceil\log_2(k+1)\rceil\). In comparing \(f(z)\) to \(f(\lfloor z/2\rfloor)\), even \(z\) costs nothing and odd \(z\) needs only the adjacent comparison at \(z-1\), since \(f(z-1)=f((z-1)/2)\). At depth \(i<r\), the map from \(n\bmod 2^{s+i}\) to \(\lfloor(n+j)/2^i\rfloor-1\bmod 2^s\) has exactly \(2^i\) preimages per class. Thus the bad pairs of original rough endpoints have at most \(O_\eta(x/(L^2\sqrt L))\) representatives per comparison by the preceding class sieve, as long as \(s+i\le(\log_2 x)/3\). At depth \(r\) the two ancestors differ by at most one; the last adjacent comparison uses the same bound. All intermediate inputs are positive on this slab for \(k=\exp(o(\sqrt L))\). The argument in fact applies uniformly for \(\log k\le c_0 L\) with a small absolute \(c_0>0\). Above that range the displayed error in (3) dominates the trivial bound. With \(0\le j<k\), the positive input convention holds in the whole nontrivial range. Negative \(j\) are used only when \(k=o(x)\) and the original range is bounded away from 0.

Consequently every invariant \(0\le f\le1\) has
\[
 \frac{1}{x/L^2}\sum_{\substack{x/2\le n\le x-2\\ n,n+2\ {\rm rough}}}
       |f(n+j)-f(n)|
       \ll_\eta (1+\log(2+|j|))/\sqrt L                              \tag{5}
\]
in the nontrivial range, with \(r\) chosen for \(|j|\). The one-prime variant has denominator \(x/L\). This argument charges the number of binary levels, not all intervening integers. For \(f=B\), pointwise
\[
 |A_{k,S}-B(n)A_{k,D}|\le k^{-1}\!\sum_{j<k}|B(n+j)-B(n)|.
\]
Average (5), use (1),(2), to get (3).

In particular, even a bounded cofactor-dependent signed coefficient may multiply the comparison. For instance \(\sum_{\mathcal D} W'' (A_{k,S}-\theta B(n))=o(H)\) in the range of (3), for the original partner and orientations. A bounded Lipschitz function of that mean has the analogous replacement by its value at \(\theta B(n)\). Thus the local mixed signal has genuine information, namely the actual eventual basin on the same rare rows; its terminal frequency contributes the single constant \(\theta\) at this scale. We have not obtained independence of \(B\) from the original signed entries, a lower for the twin atom, or a claim for discontinuous tests exactly at a limiting threshold.
