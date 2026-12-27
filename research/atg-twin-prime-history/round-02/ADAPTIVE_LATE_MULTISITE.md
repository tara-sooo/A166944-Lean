# Distinct readout places, their covariance, and history-wide parity exclusion

Paper addendum to [ADAPTIVE_LATE_PAIR_MOMENT.md](ADAPTIVE_LATE_PAIR_MOMENT.md). The two-positive-prime estimate is not restricted to the two neighbors at one site. It gives a conditional second-moment comparison for many actual cheap readouts in the same revealed history, allowing completely dependent choices of their positions from the record. This is still not a full-boundary merger theorem or a twin-prime lower bound.

Use the same absolute late band \({\cal P}\), harmonic mass \(h\), small constants for the history expansion, and power-error exponent \(\eta_0\). All observed integers are of order \(X\), with positions determined by the complete cheap leaf. Let two observation places at a leaf be integers \(n_1=x+d_1\), \(n_2=x+d_2\) (either neighbor of any chosen actual physical site, so the \(\pm1\)'s can already be included in \(d_i\)). Define \(I(n)=\sum_{p\in{\cal P}}{\bf1}_{p\mid n}\). Assume \(d_2-d_1\ne0\) at each retained leaf. No relative spacing is otherwise required.

## 1. Any two distinct observation places

For the genuine weighted history population \(E\), the conclusion is
\[
 \sum_{E\ {\rm actual}} I(n_1)I(n_2)
 =X\pi(E)\,h^2(1+O(H^{-2}))+O(X^{1-\eta_1})
\]
for some fixed \(\eta_1>0\). In particular the two places need not belong to the same physical vertex, and the gap may be chosen adaptively from the cheap record. Readout sites can also be weighted convexly as in the parent. The formula is about pair moments, not independence at all orders.

Here are all changes to the preceding proof. For each expanded progression and fixed record, put \(\Delta=d_2-d_1\ne0\). If two different late primes \(q>r\) hit the two places, assign the larger as the modulus, and write the integer with the smaller prime as \(rv\). The other observation imposes
\[
 rv\equiv \pm\Delta\bmod q .
\]
The progression for the observed integer \(rv\) is again \(rv\equiv a\bmod m\), and the product interval is of length \(X+O(1)\). For every \(q\nmid\Delta\), the prime exponential-sum argument of the preceding note applies verbatim with \(C=\pm\Delta\ne0\bmod q\). Its uniformity in frequencies is essential: \(\Delta\) can change completely between leaves. The two orientations, covering which observation bears the larger label, are included separately.

For \(q\mid\Delta\) in the late band, there are only \(O(1)\) possibilities, because \(|\Delta|=O(X)\) and \(q\gg\sqrt X\). For each such \(q\), and each smaller \(r\ne q\), its possible cofactor must now be \(0\bmod q\). The cofactor interval has length \(X/r+O(1)\), so there are \(O(1)\) possibilities even if one drops the progression restriction. Summing \(r\le U\) therefore costs \(O(U)\) per expanded class for all these exceptional moduli. Their missing unrestricted harmonic main contribution is also at most \(O(X^{1/2})\), since \(\sum_{q\mid\Delta,\ q\in{\cal P}}1/q=O(X^{-1/2})\). Both errors remain power-small after the parent's absolute expansion.

There is one other difference from the same-site opposite-neighbor formula: a common late prime can hit both distinct observation integers when it divides \(\Delta\). There are again only \(O(1)\) such primes. Contrasting with two distinct pins, each gives just one genuine CRT pin with count \(O(X/(mq)+1)=O(X^{1/2})\). Thus the diagonal deletions and common-prime restoring terms are power-small for this distinct-place comparison. Replacing the distinct-prime coefficient \(h^2-\sum 1/p^2\) by \(h^2\) also costs only \(O(X^{1/2})\) per progression. The proof then sums the same upper/lower signed record envelopes. These additional errors are much smaller than the previous absolute progression bound.

If the two observed integers coincide, the above argument does **not** apply: \(\Delta=0\) would make every modulus exceptional. In particular for \(Y\) exceeding the square root of all observed integers, \(I(n)^2=I(n)\), not \(h^2\). When the physical sites are distinct multiples of six, all their different neighboring integers are distinct automatically, since two different centers differ by a nonzero multiple of six, not by \(2\). Opposite neighbors at one center are also distinct and governed by (the more exact diagonal formula of) the parent pair theorem.

## 2. Conditional first and second moments of many cheap observations

Suppose each retained leaf supplies a list of \(m=m(X)\) distinct observation integers as above, with \(m\) at most a fixed power of \(L\), and \(m\) the same on the leaves under discussion. For the normalized actual history law on an abundant retained event \(E\), put \(S=\sum_{\ell=1}^m I(n_\ell)\). The single-place and distinct-place estimates give
\[
 \mathbb E S=m h(1+O(H^{-2}))+O(m X^{1-\eta_1}/N(E)).
\]
Since all late primes are \(\gg\sqrt X\) and \(n_\ell=O(X)\), for sufficiently large \(X\) there are at most two such distinct prime divisors at any one observation, so \(I(n_\ell)^2\le2I(n_\ell)\). (If the lower band exceeds the square root, the sharper indicator identity applies.) Summing all ordered distinct-place pairs and the diagonal inequality yields
\[
 \mathbb E(S-mh)^2
 \ll m h+m^2h^2H^{-2}+m^2 X^{1-\eta_1}/N(E).
\]
These sums are legitimate for adaptively chosen positions: normalize by \(m\) or \(m(m-1)\) to apply the permitted convex readout weights, then multiply back by the known factor. The errors are uniform, and the polynomial-in-\(L\) number of observations is harmless relative to the power saving. When \(mh\to\infty\) and \(N(E)h^2\gg X^{1-\eta_1/2}\), the weighted population therefore has \(S=(1+o(1))\,mh\) in probability. This is a nontrivial late-prime concentration statement within the same cheap revealed histories. Higher moments and primality of the complementary factors have not been claimed.

## 3. A root-weight exclusion of all same-sign false near-square readouts in a growing cheap list

For the balanced band \(Y=c\sqrt X,\ U=C\sqrt X L^A\) with fixed \(A>0\), \(h\asymp H/L\). Let each cheap leaf record a list of at most \(m=O(L/H)\) physical sites, including any actual gate sites in its exploration, whose offsets are known without using late factors. As in the preceding note, a readout at any such site that is \(\sqrt X/L^A\)-rough and has equal Liouville signs on its two neighbors, but is **not** a twin, necessarily has two composite neighbors and hence two opposite-side late hits in this band (enlarge the fixed band constants for the site interval).

For each listed site the preceding opposite-side moment counts this false occurrence at most by its two-prime incidence product. Sum those estimates with convex weights normalized by the maximum list length \(m\), then multiply back. It follows that the total marked-root weight of histories having even one such false readout in the whole chosen list is
\[
 O\big(X D_X\,mH^2/L^2+mX^{1-\eta_1}\big)
 =o(XD_X).
\]
No overlap between lists on different roots, and no independence of the selected positions, is required. In particular, one cannot object that there might be many origins with the same false endpoint: those origins have their true multiplicity in this upper estimate. If a same-sign near-square-rough condition occurs on a positive proportion of the actual growing observation lists, this now forces true twins. The lower bound for occurrence of that roughness-and-sign condition is still missing. The whole statement is confined to the bounded-cost observation history, not arbitrary suffixes or endpoints whose positions themselves require unchecked high tests to determine.
