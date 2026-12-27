# Full label range: two remote large fires joined through moderate fires

Paper extension of `wedge.md` and `tree.md` on fixed base `ac1fe6e3c88105112850aedb57e1742155d7f254`. Write \(H=\log L\). This extension uses the same prime-modulus Kloosterman bound as `research/twin-prime-sparse-gate-transfer/arrivals.md\), not a probabilistic independence assumption. All tree sizes below are fixed in the analytic estimates.

**Proposition.** For fixed \(m\ge3\) set \(U=X^{1/(64m)}\); assume \(\exp(H^2)\le B\le U\), \(0\le S\le L^2\). On a positive proportion of the good cuts one may pre-stop at a routing-independent family of at most
\[
 C_m w(1+S)^{m-1}\left[(\log B)^{-2m}
       +\frac{(1+H)^m}{L^4}+\frac{L^m}{B}\right] \tag{6}
\]
actual physical edge symbols, with this consequence: there is no remaining \(m\)-edge configuration of the rooted form in `tree.md` **even with all labels allowed in \([B,w]\)**. Pre-stop means stopping just before traversal of a flagged edge; such stops are artificial. In particular, for every shared deterministic routing, the directed clusters of selected \([B,w]\)-edges successively linked by intervening physical displacements at most \(S\) have fewer than \(m\) arrows after these pre-stops. The proof does not charge every original large-cluster arrow to a flag: for some configurations it flags just the two large arrows. The term \((1+H)^m/L^4\) is the cost of these extra flags.

Thus \(S=0, B=\exp(L^{3/(2m)})\) still costs \(O_m(n/L)\) at the **full** upper endpoint; in particular \(m=4\) lowers the threshold exponent to \(3/8\). For a slow diagonal as in `tree.md`, choose \(B=\exp(L^{2/m}), S=L^{1/(2m)}\). For each fixed \(m\) the right side of (6) is eventually at most \(w/L^{13/4}\), after enlarging the threshold depending on \(m\). One can consequently let \(m=m(X)\to\infty\) arbitrarily slowly subject to these thresholds, with \(B=\exp(L^{o(1)})\), \(S=L^{o(1)}\to\infty\), \(o(n/L)\) flags. No explicit growing-dimensional sieve is asserted.

## Compression at the two large arrows

If at most one of the \(m\) labels exceeds \(U\), use (5) in `tree.md`, flagging its \(m\) arrows. Otherwise choose a pair of labels \(P,R>U\) minimizing distance in the undirected tree on the \(m\) arrows; all intervening labels on their unique connecting tree path are at most \(U\). Ignore everything off this path and flag its two large arrows. Small letters on this path need not be distinct. Fix their equality pattern, numerical values, signs, and each signed offset on the path, for at most \(O_m((1+S)^{m-1})\) offset tuples. Let \(K\) be the product of their **distinct** prime labels, so \(K\le U^{m-2}\le X^{1/64}\) (empty product 1).

We claim a normal form with a basepoint \(z\asymp X\) and two fires
\[
 x_P=z+a+d(P),\qquad x_R=z+b+j d(R),\qquad j\in\{0,1\}. \tag{7}
\]
Every intervening small fire has its center \(z+c_i\); \(a,b,c_i\) are fixed multiples of 6 of magnitude \(O_m(U+S)\), independent of the two large labels. For incomparable arrows in the rooted tree, root the connecting path at its lowest common ancestor (one of the small arrows) and take its landing as \(z\). All shifts up both sides come only from intervening small labels and the recorded offsets; both high leaves then enter with their own \(d\), so \(j=1\). For comparable arrows label the lower arrow \(R\). Take \(z\) to be precisely the endpoint of that arrow to which the first upstream node's landing was linked. If this was its source, then \(x_R=z\), \(j=0\); if its landing, \(x_R=z+d(R)\), \(j=1\). This removes \(R\) from all later intermediate shifts. The upper arrow again contributes its own \(d(P)\). The extra common slab or lattice restrictions on \(z\) may be discarded for upper bounds. Prescribed signs on small fires pin \(z\equiv\gamma\pmod K\) to one class, unless inconsistent; discard such cases.

If \(P=R\) then \(x_P-x_R=a-b+(1-j)d(P)\). For \(j=1\) the difference \(a-b\ne0\) is a multiple of 6; for \(j=0\), reduction modulo \(P\) at the two signed hits instead involves the odd numbers \(a-b-e(P)+\sigma\), \(\sigma=0,2,-2\). All relevant integers in either case are nonzero and have size \(O_m(X)\). The candidate sum \(\sum 1/P\ll_m L/(U\log U)\) with no second high pin; the progression upper bound for each is \(O(X/(KP))\). This term is harmless in (6), including the subsequent sum over small primes. Assume henceforth that the two high primes differ.

**Small-product high pair.** When \(\min(P,R)\le X^{1/4}\), the progression has length \(\gg X/(KPR)\gg X^{1/4-1/64}\). Use the two-center sieve of `wedge.md` with fixed cutoff \(X^{1/(1000m)}<\sqrt U\) at both centers. It gives \(O_m(XF(x_P-x_R)/(KPR L^4))\) including the absorbable rounding. Omitting primes of \(K\) costs \(O_m(1)\). For fixed \(R\) and signs, \(x_P-x_R\) is a shift of \(P\), independent of \(P\) in its shift. The uniform prime mean removes this factor, and both harmonic sums over \([U,w]\) are \(O_m(1)\) since \(U\) is a fixed power for fixed \(m\). The cost for these two primes is \(O_m(X/(K L^4))\).

## Two truly large primes, unequal pinned shifts

For the rest \(P,R>X^{1/4}\). Fix their residue signs \(e(P),e(R)\), their dyadic boxes of side scales \(M,N\), and signs \(\epsilon,\epsilon'\) such that \(P\mid x_P+\epsilon, R\mid x_R+\epsilon'\). Put
\[
 \alpha=a+\epsilon-e(P),\quad \beta=b+\epsilon'-j e(R),\quad
 \Delta=\beta-\alpha,\qquad z+\alpha=Pu,\quad z+\beta=Rv.
\]
The two sources' neighboring pairs are \(P(u+1), P(u+1)-2\epsilon\) and \(R(v+j),R(v+j)-2\epsilon'\). If \(\Delta\ne0\), then \(|\Delta|=O_m(U+S)=o(P)\), so \(\Delta\not\equiv0\bmod P\). Fix \(P\) and leave \(R,v\) free in a rectangle of sides \(\asymp N,\asymp X/N\). We impose
\[
 Rv\equiv\Delta\pmod P,\qquad Rv\equiv\gamma+\beta\pmod K,\quad (R,K)=1.
\]
The second and third conditions specify exactly \(\phi(K)\) residue pairs modulo \(K\), even if \(\gamma+\beta\) is not a unit. Sieve the following five polynomials:
\[
 R,\quad v+j,\quad R(v+j)-2\epsilon',\quad Rv-\Delta+P,\quad Rv-\Delta+P-2\epsilon. \tag{8}
\]
The last two are \(P(u+1)\) and \(P(u+1)-2\epsilon\), so avoidance below a small fixed power of \(X\) is necessary by legality. The first is legitimate because \(R>X^{1/4}\) is prime. Drop all small-source roughness.

For squarefree \(d\) supported on sieve primes away from \(K,P\), the number of forbidden residue pairs at every prime of \(d\) is multiplicative and at most \(d5^{\omega(d)}\). For **each** admissible residue pair modulo \(Kd\) counted in this sieve term, completion on the nonzero modular hyperbola modulo \(P\) gives
\[
 \frac{P-1}{P^2}\frac{\mathcal V}{(Kd)^2}
 +O\!\left(\sqrt P L^2+1+\frac{(N+X/N)L}{P}\right),\tag{9}
\]
where \(\mathcal V\asymp X\) is the rectangle area; the constant is independent of the residue class and \(K,d\). Indeed substitute \(R=R_0+Kd i,v=v_0+Kd k\), translate both variables modulo \(P\), and apply the complete prime-modulus Kloosterman estimate to nonzero Fourier frequencies as in the pinned `arrivals.md`, (16). The completed product class \(\Delta(Kd)^{-2}\) is nonzero. The zero-zero term has interval-rounding error \(O(1+(N+X/N)/P)\); a single zero frequency costs \(O((N+X/N)L/P)\), and the double-nonzero frequencies cost \(O(\sqrt P L^2)\). We have kept both logarithms rather than needing cancellation in the single-zero term.

At \(\ell\ge11\) not dividing \(KP\), one forbidden line is \(R=0\). Else the four values of \(v\) are
\[
 -j,\quad -j+2\epsilon'/R,\quad (\Delta-P)/R,\quad (\Delta-P+2\epsilon)/R.
\]
For \(j=1\) the forbidden count is \(5\ell+O(1)\) uniformly, since each cross-pair equality fixes \(R\). For \(j=0\) it has the same count except possibly at primes dividing one of the finitely many nonzero shifts \(P-\Delta+c\), \(c\in\{0,\pm2,\pm4\}\). (All are nonzero because \(|\Delta|=o(P)\).) Thus the sieve local product is \(O(L^{-5}F_*(P))\), where \(F_*=1\) in the first case and is a bounded-power product of the usual singular factors for those shifts in the second. Its dyadic prime mean in \(P\) is bounded by `wedge.md`. Omitting \(K\) costs \(O_m(1)\).

For explicit errors use Selberg weights supported through \(D=X^{1/200}\), hence summed moduli \(\le D^2\); sieve through \(X^{1/10000}\). The denominator and coefficient arguments of the three-fire note apply with \(g(\ell)\le5/\ell\). In particular \(|\lambda_d|\ll(1+L)^5\). Summing the absolute error of (9) over class pairs and the weight squares costs
\[
 O\left(K X^{1/50}(1+L)^{18}\left(\sqrt P L^2+1+(N+X/N)L/P\right)\right).
\]
Here \(\sum_{d,e\le D} [d,e]5^{\omega([d,e])}\ll D^4(1+L)^8\). Dividing the error by \(X/(P K L^5)\) costs at most \(O(K^2 X^{1/50-1/4}(1+L)^{25})=o(1)\), since \(P\ll\sqrt X\), \(N+X/N\ll X^{3/4}\). The main-term factor from the small pins is \(\phi(K)/K^2\le1/K\). Summing over the prime \(P\) in its box, at cost \(O(1/L)\) with harmonic weighting (including \(F_*\)), gives \(O_m(X/(K L^6))\) per dyadic pair.

## Equal pinned shifts

If \(\Delta=0\), then \(j=1\) since \(\alpha\) is even and \(\beta\) is odd for \(j=0\). Write \(z+\alpha=PR T\), with \(1\le T\ll X/(MN)\) since \(P,R\) are distinct. Set \(K_0=(K,\gamma+\alpha), K_1=K/K_0\). Squarefreeness and \((PR,K)=1\) force \(K_0\mid T\) and \((T,K_1)=1\). For fixed such \(T\), \(PR\) is in one **unit** residue class modulo \(K_1\), so there are \(\phi(K_1)\) allowed pairs. Ignore any other conditions modulo \(K_0\).

In the \(P,R\) rectangle sieve the six forms
\[
 P,\quad R,\quad RT+1,\quad PT+1,\quad P(RT+1)-2\epsilon,\quad R(PT+1)-2\epsilon'.
\]
At \(\ell\ge11,\ell\nmid KT\) their union has \(6\ell+O(1)\) forbidden pairs, by the four lines and two curves proof of `arrivals.md`, (17): the curves intersect in at most two points by subtraction and a quadratic of leading coefficient \(T\not\equiv0\). At primes dividing \(T\) sieve nothing, paying \(F_0(T)=\prod_{\ell\mid T}(1+C/\ell)\) in the upper bound. With the same Selberg support the absolute rounding is \(O((1+L)^{22}(X^{1/100}(M+N)+K_1 X^{1/50}))\): at modulus \(d\) there are at most \(K_1d6^{\omega(d)}\) residue pairs and single-pair error \(O((M+N)/(K_1d)+1)\). This is \(o(MN/(K_1 L^6))\) uniformly. Thus the fixed-\(T\) bound is \(O_m(MN F_0(T)/(K_1 L^6))\).
Since \(F_0(K_0)\ll_m1\) and \(\sum_{v\le V}F_0(v)\ll V\) by the convergent squarefree divisor expansion, the sum over multiples of \(K_0\) gains exactly the other needed inverse factor \(1/K_0\). If there is no positive multiple in range, the count is zero, not an additive rounding loss. This proves \(O_m(X/(K L^6))\) per dyadic pair again, including the case when the small pinned residue is zero.

## Summation and scope

There are \(O(L^2)\) truly large dyadic pairs. In every distinct-large-pair case the total is \(O_m(X/(K L^4))\) for fixed small choices and offsets. Summing each distinct small pin with reciprocal weight costs \(O(1+H)\) by Mertens (no fee per repeated occurrence once its equality pattern is fixed). Signs, equality patterns, connecting tree shapes and choices of the two arrows cost constants depending only on \(m\). The equal-large-pair cost also fits the last term of (6) after these sums. Sum the \(m-1\) or fewer offset parameters and average over cuts. Every original \(m\)-arrow configuration either has all its arrows flagged by the one-large rule or has its selected pair of large arrows flagged by the compressed rule. Any remaining component of size at least \(m\) in a shared deterministic policy would supply a remaining rooted \(m\)-arrow subtree, contradiction.

These are actual geometric-displacement and legal-divisibility screens; no claim is made that the unflagged portions between these clusters have small total displacement, that each source has bounded incoming seed mass, or that the residual arithmetic packet toll is below its terminal margin.
