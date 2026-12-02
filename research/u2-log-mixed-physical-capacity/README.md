# U2 — mixed logarithmic rectangles and physical least-factor capacity

2026-12-02 JST. Independent paper research; base 6e108eb75966d99fed1cb3fdb35b0db1675f64a6. Unconditional theorems only. No Lean formalization, priority claim, or proof of twin infinitude. The positive finite certificates below do not establish an unbounded sequence.

## 1. Fixed-v calculation and coefficient mass

Notation from [analytic.md at base](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/analytic.md): B_u(n)=sum_{d|n,d<=u} mu(d), F_H=mu L_H. Choose H=2 (so L_2(n)=log 2 for every n; the d=2 term has zero integral). For v>2 the integrand after integrating u is
$$
C_v(n)=(\log 2)\mu(n)\mu(n+2)\sum_{e\mid n+2,e\le v}\mu(e).
$$
Put $b_e(V)=\log(V/\max(2,e))$ for $e\le V$ (zero otherwise). Integrate $v$ over $(2,V]$ with $dv/v$ to get $C_{2,V}$. This is an actual subrectangle when $n/D_j\ge2,(n+2)/E_j\ge V$.

More generally one can keep fixed $H>1$ and coefficients $\alpha_d=\mu(d)\log(H/d)$ for $d\le H$. The compatible congruences $d|n,e|n+2$ require $g=(d,e)|2$. Write $\ell=[d,e]$, $n=\ell k+r$, $0\le r<\ell$. For squarefree $d,e$, multiplicativity on coprime factors gives the exact identity
$$
\mu(d)\mu(e)\mu(n)\mu(n+2)=
g_d((e/g)k+r/d)g_e((d/g)k+(r+2)/e),
\quad g_a(t)=\mu(t)1_{(t,a)=1}.
$$
Nonsquarefree $d$ or $e$ contributes zero. In particular **the outer Möbius coefficients become nonnegative**, not a new source of coefficient cancellation. The affine determinant is $2/g$, nonzero even when both leading coefficients vary.

For $Y<n\le x$, $Y\ge 2\ell$, the term without logarithmic cutoff weights equals
$$
\ell^{-1}\sum_{Y/\ell<k\le x/\ell}
\frac{g_d((e/g)k+r/d)g_e((d/g)k+(r+2)/e)}{k}+O(1/Y).
$$
The endpoint replacement costs at most two terms, and the reciprocal replacement follows from summing $r/(\ell^2 k^2)$. For fixed $H,v$, all forms are fixed, $g_d,g_e$ are multiplicative and bounded by 1. The nonpretentiousness of $g_d$ follows from Tao's Cor. 1.5 and discussion on p.6: on primes it differs from Liouville only at primes dividing the fixed $d$. Removing these finitely many prime values changes the distance by at most $\sum_{p|d}1/p$. For fixed character and fixed bound on $|t|/x'$ the distance tends to infinity, uniformly over finitely many characters of bounded period. Thus in any window with $Y\ge2\ell$, $\omega=x/Y\to\infty$, the correlation is $o_{H,v}(\log\omega)/\ell+O(1/Y)$. For a prefix one can omit finitely many initial terms and use the same theorem with the transformed prefix endpoint; this gives $o_{H,v}(\log x)$. Integrating fixed $v\le V$ is a finite divisor expansion, so $C_{H,V}$ is also $o_{H,V}(\log x)$ in the log average.

For H=2, $\ell=e$, $r\equiv-2\bmod e$. At fixed v the total harmonic coefficient mass is exactly
$$
K_2(v)=(\log2)\sum_{e\le v}\mu^2(e)/e
=\frac{6\log2}{\pi^2}\log v+O(1).
$$
The integrated mass, with the positive coefficients after the above factorization, is exactly
$$
K_2^{\rm int}(V)=(\log2)\sum_{e\le V}\frac{\mu^2(e)b_e(V)}e
=\frac{3\log2}{\pi^2}\log^2 V+O(\log V).
\tag{U2.1}
$$
Here $\sum_{e\le v}\mu^2(e)/e=(6/\pi^2)\log v+O(1)$ follows from $\mu^2(e)=\sum_{a^2|e}\mu(a)$ and the convergent $a^{-2}$ sum (or squarefree counting and partial summation). Integrate this estimate in $dv/v$. This is the mass of this CRT/factorization expansion, not a lower bound on every conceivable representation or on the signed correlation.

For general fixed $H$, the same calculation gives integrated mass
$$
\frac12\log^2 V\sum_{d\le H}\frac{\mu^2(d)\log(H/d)}d c_d+O_H(\log V),
$$
where $c_d=(6/\pi^2)\prod_{p|d,p>2}p/(p+1)$, multiplied by $4/3$ if $2|d$. Indeed, the squarefree harmonic sum restricted by $(d,e)|2$ excludes odd primes dividing $d$ (local factor $1/(1+1/p)$), and when $2|d$ it weights even $e$ by 2 instead of 1 (factor $(1+2/2)/(1+1/2)=4/3$).

On a dyadic interval the physical upper endpoint on the right lies between $(X+2)/E$ and $(2X+2)/E$. These coefficient envelopes differ in mass by $O_H(\log(X/E))$ (integrate the fixed-v mass over an interval of log-length at most log 2). Thus for the allowed cuts the envelope has order $\log^2 X$, including the recommended near-square-root cuts. This observation does not replace the moving-endpoint correlation by a fixed endpoint or grant a per-dyadic Tao bound.

## 2. Quantifier audit and an entire mixed rectangle for slow cuts

Primary source [T1], arXiv v4 pp.5–6, Theorem 1.3 and Corollary 1.5, checked including page images. The nonasymptotic theorem takes fixed affine coefficients and an error $\varepsilon>0$, then $A$ sufficiently large depending on those coefficients and $\varepsilon$; $x'\ge\omega\ge A$; for all characters of period <=A and all $|t|\le Ax'$, the prime distance must be >=A. Both functions may depend on the scale provided each is multiplicative and 1-bounded and the stated conditions hold. In the factorized formula $g_e$ may vary and needs no nonpretentious condition, but $e/g$ is a growing affine coefficient, so the needed A is not supplied uniformly. The nonpretentious function is $g_d$ with fixed d. The distance is at most $2\sum_{p\le x'}1/p=O(\log\log x')$. The fact that it diverges for each fixed A does not certify a given growing threshold. The fixed dyadic window has $\omega$ about 2, not tending to infinity.

For example on $(\sqrt x,x]$ the transformed endpoint is $x'=x/\ell$, $\omega=\sqrt x$ if $\ell\le\sqrt x$. For a uniform bound $\varepsilon$ in this finite list of forms the integrated normalized error is at most $\varepsilon K_H^{\rm int}(V)+O_H(V\log V/(Y\log\omega))$. The second estimate follows by summing the unscaled cutoff weights, at most $O_H(V\log V)$, against $O(1/Y)$; no large growing endpoint is justified by the first term. For $V\to\infty$, $\varepsilon=o((\log V)^{-2})$ is sufficient for termwise absolute errors to vanish. By diagonalization one may take a sufficiently slowly growing $V(x)$, choosing thresholds for each finite list with $\varepsilon_k=k^{-1}/(1+K_H^{\rm int}(k))$, also guaranteeing the endpoint error tends to zero and $V(x)\le \min_{n\in(\sqrt x,x]}(n+2)/E_{j(n)}$. This removes only an arbitrarily slow low strip, **not** a bound on the full negative residual. In particular fixed low-square and fixed mixed-rectangle removal must not be counted as a full-budget saving.

Another legitimate varying-function test: $\mu_z(t)=\mu(t)1_{P^-(t)>z}$ (with value 1 at t=1) is multiplicative and 1-bounded. For every prime removed, its distance summand becomes $1/p$, at least half of the old summand; hence $\mu_z$ is uniformly nonpretentious at any fixed threshold as $x'\to\infty$. Even if $z=\sqrt{x+2}$ and the two fixed forms are $n,n+2$, so that in a high window their product detects actual twins, the theorem yields only an unnormalized $o(\log\omega)$, already much larger than a one-pair signal and no lower bound. Normalizing by rough-set densities would exceed the 1-bound. It does not yield the original log-prime-weighted correlation.

There is a different reduction for the **entire** right mixed region, using freedom in E. Keep H=2; choose $E_j\to\infty$ sufficiently slowly and still obey the cut bound, with $D_j$ any allowed cut. For fixed E,
$$
\sup_{X\le t\le2X}\left|\sum_{X<n\le t}\mu(n)A_E(n+2)\right|=o_E(X).
$$
Expand the squarefree factor of $A_E$ using $\sum_{a^2|n+2}\mu(a)$ and first keep $a\le K$. The omitted absolute sum is bounded by $C_E(X/K+\sqrt X)$ from counting multiples of squares, with $C_E=\sum_{e\le E}\log(E/e)$. For fixed E,K the remaining sums of $\mu(n)$ are over the fixed residue $-2\bmod [e,a^2]$. The prime number theorem for Möbius in fixed reduced progressions gives $o(X)$ uniformly in these endpoints. If the modulus is even, use $\mu(2m)=-\mu(m)1_{2\nmid m}$ and $m\equiv-1\bmod [e,a^2]/2$, then impose oddness; the resulting progression is reduced. Let K tend to infinity after X. Partial summation gives $o_E(1)$ per dyadic interval with weight $1/n$. Choose increasing thresholds $J_k$ such that for every $j\ge J_k$ the bound for E=k is <=1/k and the cutoff conditions hold; choose $E_j=k$ on $J_k\le j<J_{k+1}$. This is unconditional and does not use ordinary two-point Elliott.

The full right mixed contribution (all $v>2$ up to $(n+2)/E_j$, not merely a bounded strip) is exactly
$$
(\log2)\mu(n)(G_{E_j}(n+2)-(\log2)\mu(n+2)).
$$
Using $G_E=A_E-P$, the above slow-cut choice, and Tao for $\mu(n)\mu(n+2)$, its normalized log average up to $x=2^{J+1}$ equals
$$
-\frac{\log2}{\log x}\sum_{3<p\le x+2}\frac{\mu(p-2)\log p}{p-2}+o(1).
\tag{U2.2}
$$
This is a full-region reduction, **not a numerical saving or cancellation**. It isolates a fixed-shift prime-weighted Möbius correlation; the unconditioned two-point theorem does not estimate it at this scale. No claim for the original fast E schedule or for the other mixed/high-high terms. Even if this term vanished, the other terms would still require a combined negative-budget estimate. No shifted-prime cancellation theorem is assumed.

Sparse signal: with at most one twin per dyadic block, the hypothetical total log-weighted twin sum is bounded by $C\sum_j j^2/2^j<\infty$, even with infinitely many occupied blocks. Thus normalized log mean cannot distinguish this possibility from finite twins. This is a logical sensitivity calculation, not a statement about the actual distribution. Neither a fixed positive asymptotic margin nor divergence of this weighted sum is necessary for infinitude. Switch to physical coordinates.

## 3. First rough center: unique witnesses and a lower bound for actual overlaps

Use the clock-free $m(x)=\min(P^-(x-1),P^-(x+1))$ on positive multiples of 6 as in [assets.md at base](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/assets.md). No chronological MIN statements are transported. Take consecutive primes $w<q$ (w>=5), $X=q^2-7$ (a multiple of 6), $K=X/6$, $\mathcal I=\{6,12,\ldots,X\}$. The same counts work in any subinterval with its own cardinality. Since $X+1<q^2$, a point with $m(x)>w$ is a twin center. If twins were finite, for all sufficiently large w this entire prefix would be empty of w-rough centers: $M(w)>X$. Conversely, even a single survivor for unbounded w proves infinitude, since its two primes are >w. This is not a uniform maximal repair-width or basin-finiteness target.

For each side define $p_\pm(x)=P^-(x\pm1)$, including a prime endpoint as its own least factor. They are distinct because any common divisor divides 2 and both endpoints are odd. Each eliminated point has a unique global witness $(\mathrm{side},\min(p_-,p_+))$; no fictitious witness or repeated charge within a side. Let $R_z=\{x\in\mathcal I:m(x)>z\}$ and
$$
S_\pm(z,t)=\{x\in R_z:p_\pm(x)\le t\},\quad
O(z,t)=S_-(z,t)\cap S_+(z,t).
$$
Then
$$
|R_t|=|R_z|-|S_-(z,t)|-|S_+(z,t)|+|O(z,t)|.
\tag{U2.3}
$$
For any $z<y\le w$, $O(z,y)\subset O(z,w)$, so an upper capacity for the entire prefix is
$$
K-|R_z|+|S_-(z,w)|+|S_+(z,w)|-\underline O(z,y),
\tag{U2.4}
$$
where $\underline O(z,y)$ is any certified lower bound on the actual overlap. Capacity <K certifies one twin (the strict integer deficit suffices). An improved split counts low witnesses up to y, subtracts their overlap, then counts high witnesses *on R_y*, automatically excluding cross-overlaps with the low witnesses.

Here is a lower bound with **both thresholds growing as powers** of the physical coordinate, not a full-period density transfer. Let $z=X^\alpha,y=X^\beta$ with $0<\alpha<\beta$ fixed, $\beta>0$ sufficiently small depending on a prescribed $\eta>0$, and $\beta<1/8$. Define
$$
D_2(z)=\prod_{5\le p\le z}(1-2/p),\quad
a=\prod_{z<p\le y}(1-1/p),\quad b=\prod_{z<p\le y}(1-2/p).
$$
All prime products here omit 2,3. For ordered distinct primes $z<p,r\le y$, consider exactly the physical points $p_-(x)=p,p_+(x)=r$. For p<r, pin $x=1\bmod p,-1\bmod r$; for primes t<p forbid both classes and for p<t<r forbid the plus-side class; pins automatically veto the other class at p and r. For r<p interchange sides. On the $k=x/6$ progression modulo pr, the count at each extra squarefree modulus d coprime to pr is
$$
(K/(pr))\nu(d)/d+O(\nu(d)),\qquad
0\le\nu(t)\le2,\quad \nu(d)=\prod_{t|d}\nu(t).
$$
The local product for p<r is
$$
\frac1{pr}\prod_{5\le t<p}(1-2/t)\prod_{p<t<r}(1-1/t).
$$
Use the fundamental lemma [S1] with level $D=X^{1/2}$ and sifting limit y. Its dimension condition holds uniformly since $\nu(t)\le2$ for t>=5, and $g(t)=\nu(t)/t$. All remainders sum to $O(D\log(2D))$ per pair because $2^{\omega(d)}\le\tau(d)$. Taking beta small enough gives relative error <=eta in the main term (s=log D/log y large); summing over at most $y^2$ ordered pairs gives total $O(y^2 X^{1/2}\log X)=o(X/\log^2 X)$. These populations are disjoint by their actual side minima. Their local products sum exactly to $D_2(z)(1-2a+b)$: this is a finite CRT identity on the product of primes <=y, with neither/either side having a hit between z and y, not an assumption that physical counts equal complete-period averages. Therefore
$$
|O(z,y)|\ge(1-\eta)K D_2(z)(1-2a+b)-O(y^2X^{1/2}\log X).
\tag{U2.5}
$$
By Mertens products, $a\to\alpha/\beta,\ b\to(\alpha/\beta)^2$ and $D_2(z)\asymp 1/\log^2 X$ for fixed alpha. For $\alpha=\beta/2$ the overlap lower bound is $(1-\eta+o(1))K D_2(z)/4$. This is a positive order-$X/\log^2 X$ overlap of **actual** least-factor witnesses. No multiple counting of the same side or pair.

For the single-side classes with least factor $p\in(z,y]$, pin p, veto both sides for t<=z and the selected side for z<t<p. The same lemma and summation gives
$$
|S_\pm(z,y)|\le(1+\eta)K D_2(z)(1-a)+O(yX^{1/2}\log X).
$$
The main sum telescopes by the one-side product. With (U2.5), the middle-stage capacity is at most
$$
K D_2(z)[1-b+\eta(3-4a+b)]+o(X/\log^2 X).
\tag{U2.6}
$$

## 4. Whole-prefix capacity and square-root shell

For the remaining high witnesses on $R_y$, fix prime $p>y$ and sign. Write the pinned endpoint as $p h$; $h$ lies in a single invertible residue mod 6 and $h\le(X+1)/p$. It may be 1 (prime endpoint). As the original least factor is p and the opposite endpoint is y-rough, h and $ph\pm2$ avoid all primes <=y; for primes t>=5 in this range the two forbidden classes are distinct and p invertible. Use the same fundamental lemma with level $X^{1/4}$, dimension 2, choosing beta still smaller if needed for relative error <=eta. The physical class length is $K/p+O(1)$; summed endpoint/remainder error over p<=w=O(sqrt X) is $O(X^{3/4}\log X)=o(X/\log^2 X)$. Consequently the sum of both sides' high witness counts on $R_y$ is at most
$$
2(1+\eta)K D_2(y)\sum_{y<p\le w}\frac1p+o(X/\log^2 X).
$$
This is a genuine upper capacity (overlap among high-high witnesses is not yet subtracted). Consecutive primes satisfy $w\sim q$ by the PNT, so the sum tends to $L_\beta=\log(1/(2\beta))$. Combining only disjoint stages yields an upper bound on covered points within $R_z$:
$$
K D_2(z)\big[1-b+2bL_\beta+\eta(3-4a+b+2bL_\beta)+o(1)\big].
\tag{U2.7}
$$
Meanwhile $|R_z|\ge (1-\eta)K D_2(z)-o(X/\log^2 X)$ by the same lemma on the original lattice. At the small beta actually allowed here, $2L_\beta>1$; even setting eta=0 the bracket is above 1 in the limit. Thus (U2.7) does not prove noncoverage. It specifies the numerical loss from remaining high witnesses and avoids claiming that subtracting a low-low overlap suffices. Choosing beta near 1/2 to force the formal bracket below 1 would violate the lemma's sifting/remainder constraints. This is a failure of this particular bound, not a lower bound on the true capacity.

A more favorable estimate is available in the very top band on the correct physical cohort. Let $1\le\kappa\le X^{1/12}$ and $t=\sqrt X/\kappa$ (rounding thresholds harmless). On $R_t$ a witness $t<p\le w$ is either the prime endpoint itself or the least factor of a semiprime (including p^2), because $p^3>X+1$ for large X. The same quotient AP calculation now sifts only up to $X^\delta$ for sufficiently small fixed $\delta>0$, at level $X^{1/4}$. It is valid uniformly in p and kappa, since both h and $ph\pm2$ are free of such primes, even when h=1. This gives
$$
|S_-(t,w)|+|S_+(t,w)|\ll
\frac{X}{\log^2 X}\sum_{t<p\le w}\frac1p+X^{3/4}\log X
\ll\frac{X(1+\log\kappa)}{\log^3 X}.
\tag{U2.8}
$$
The last inequality uses Chebyshev prime counting in dyadic bands above $X^{5/12}$, $w\le\sqrt{X+7}$, and absorbs the remainder. Actual high-high overlaps can only reduce this upper bound. For fixed or polylog kappa this is $o(X/\log^2 X)$ on the actual physical prefix. No lower bound on $|R_t|$ at this nearly square-root threshold has been obtained, and the middle primes $y<p\le t$ cannot be omitted. Even under extreme sparsity, an integer strict deficit of capacity relative to the *actual* cohort suffices; the present asymptotic shell bound by itself does not force such a deficit. It is possible to refine a localized exact certificate without demanding an asymptotic fixed fraction of twins.

## 5. Finite checks and next research

Run node audit.js (no dependencies). Executed the same audit function in a V8 JavaScript isolate, and persisted source and output. It independently compares least-factor classification to direct sieving of the lattice for each q, checks the factorized divisor identity for 24,995 (n,v) pairs (H=2), evaluates (U2.1) numerically at V=10 through 10^6, and checks actual low overlap and top-band capacity at q=101,251,503,1009. At q=1009, w=997, X=1,018,074, z=7, y=498: R_z=72,719; side totals 47,812 and 47,832; exact overlap O(z,w)=31,203; restricted overlap O(z,y)=28,257; partial capacity within R_z=67,387, deficit 5,332; true survivors 8,278; R_y=9,826, top witness incidences 1,661 (22 prime endpoints, 1,639 semiprime incidences), exact top capacity deficit >=8,165. First survivor x=1020. This is an exact finite partial-overlap certificate, not verification of an asymptotic inequality. The finite thresholds differ from the power thresholds in the paper.

Next: for the mixed route (U2.2) isolates a fixed-prime-shift correlation for slow E; it is not an estimate. For the sparse route, try to produce an actual cohort after excluding the middle primes, or a new lower overlap involving the middle/high witnesses that beats the whole-prefix capacity; top band cost (U2.8) is already small, but a merely small artificial capacity does not supply candidates. The chronological direct-zero route was not analyzed this round; no transport between it and the clock-free record route. No assumptions from conditional branches used. Original branches untouched; only this independent branch receives files.

## Source ledger

[T1] Terence Tao, The logarithmically averaged Chowla and Elliott conjectures for two-point correlations, Forum of Mathematics Pi 4 (2016), e8, DOI 10.1017/fmp.2016.6; arXiv:1509.05422v4 (29 July 2016), https://arxiv.org/pdf/1509.05422 , pp.5–6 Theorem 1.3 and Corollary 1.5 with subsequent Liouville/Möbius discussion; inspected text and page images 2026-12-02. The theorem is unconditional and its original quantifiers are used above.

[S1] Kevin Ford, Sieve Methods lecture notes, Spring 2023, p.38 Theorem 3.6, https://ford126.web.illinois.edu/sieve2023.pdf ; inspected original page image 2026-12-02. Fundamental lemma under dimension condition, bounded weights, support d<=D, relative error decreasing as s grows, explicit sum of remainders. Used with uniform dimension <=2, not with near-square-root sieve limit.

Classical additional inputs: prime number theorem (including fixed residue classes for Möbius), Mertens prime products/harmonic sum, Chebyshev prime bound, CRT, elementary divisor estimates. No GRH, EH, ordinary Elliott/Chowla or other conjecture. All new estimates are paper derivations; literature novelty not established.
