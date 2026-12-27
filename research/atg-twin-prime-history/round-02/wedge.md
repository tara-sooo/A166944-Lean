# A three-fire first-contact screen for legal ATG paths

Paper estimate. Base: `ac1fe6e3c88105112850aedb57e1742155d7f254`. This is an upper bound over actual integer edges. It does **not** presuppose independent paths, or prove infinitely many twin primes.

## Screen and conclusion

Use the notation of `research/twin-prime-sparse-gate-transfer/setup.md`: \(X=6\lfloor w^2/48\rfloor\), \(L=\log X\), vertices in \(6\mathbb Z\), \(e(s)=\pm1\) according to \(s\bmod6\), \(d(s)=s-e(s)\). A legal edge \((v,s)\) has \(s\) prime, \(s\mid v^2-1\), \(s\le w\), \(s\le p(v)^2\), hence every prime strictly below \(\sqrt{s}\) avoids both \(v-1,v+1\). Its landing is \(v-d(s)\). On good cuts \(I=(J,J+3w]\cap6\mathbb Z\) there are \(n\asymp w/L^2\) protected exits and \(O(n/L)\) boundary stops. Set \(\kappa=1/24\), \(\exp(\sqrt L)\le B\le X^\kappa\), \(0\le S\le L^2\); eventually \(2S+5<B\).

Consider two descending paths and their **highest** common vertex \(c\). In one arm pick two edges with labels \(p,q\ge B\), in that chronological order, and in the other one with label \(r\ge B\), all used by the time of first contact. Between the landing of \(p\) and the firing of \(q\) the total displacement is \(0\le t\le S\), not a number of moves. The displacements from the respective landings of \(q,r\) to \(c\) are both at most \(S\). No assumption about any of the intervening edges is needed. All three firing sites are distinct: the two arms have no common vertex above \(c\), and each descends strictly. The macroscopic screen only requires distance at most \(S\) between the landings of \(q,r\), a necessary condition for these two tails.

**Proposition.** On a positive proportion of the original good cuts, one can flag physical edges, independently of the routing, so that both arms of every above contact traverse a flag at or before that contact. The number of such flags is
\[
 O\!\left(w\left[
 \frac{(1+S)^2}{(\log B)^6}
 +\frac{1+S}{L^2(\log B)^2}
 +\frac{(1+S)^2 L^2}{B}
 \right]\right). \tag{1}
\]
At \(S=0,\ B=\exp(\sqrt L)\), this is \(O(n/L)\) all the way to the legal upper endpoint \(w\). The same holds at \(B=\exp(L^{3/5}),\ S=L^{1/5}\). In particular two medium final labels as low as \(\exp(\sqrt L)\) are admissible at zero lag when one arm has the required legal predecessor. The older two-final-edges screen alone uses \(\exp(L^{3/4})\) at the same loss scale. Neither side need have begun close to the other.

Take as flags the two final **physical symbols** \((x_q,q),(x_r,r)\) of every configuration below (never an integer merely congruent to a firing site). If either final label is \(\ge X^\kappa\), flag all such pairs with close landings and different sources without specifying any predecessor; this compression matters. Otherwise flag such pairs whenever they extend to one of the counted triples. A path may be stopped just before it traverses a flag; this introduces at most one artificial stop source per flag, not a true terminal. Equivalently the independent-set argument in the previous packing theorem may ignore this type of first contact as well: in a set with no charged first contact assign each removed path its earliest flag. If two assignments were the same physical edge then the paths already share its source, and their higher or equal first contact had to use an earlier flag on each side. This is impossible. No conclusion is obtained for a path born at the contact instead of traversing the displayed arrows.

## Distinct labels in the three-fire part

Let \(z\) be the landing of the final \(q\)-edge, and let the final \(r\)-edge land at \(z+h\), \(|h|\le S\). Both \(t,h\) are multiples of 6. The firing sites, in terms of actual integers, are
\[
 x_p=z+d(q)+t+d(p),\qquad x_q=z+d(q),\qquad x_r=z+h+d(r). \tag{2}
\]
Require the sites to be distinct and in the common macroscopic slab \([X/5,X/2]\). Every relevant cut configuration is covered. Let \(p\le w\) and \(B\le q,r<X^\kappa\). Suppose first that the three primes are distinct. With their hit signs fixed, \(6pqr\) pins \(z\) to a single progression. Its ambient interval has length \(O(X)\); one may use an interval of length comparable to \(X\) for an upper bound. The available number of progression indices is comparable to \(X/(pqr)\gg X^{5/12}\), since \(w\ll X^{1/2}\). Take the fixed small exponent \(c_0=1/1000\), omit primes \(\le 11\) and the pins, and sieve \(x_i\pm1\) at primes up to \(p_i^{c_0}\) for each source \(i\). All those avoidances follow from legality. Write
\[
 F(a)=\prod_{\substack{\ell\ge5\text{ prime}\\\ell\mid a(a-2)(a+2)}}(1+C/\ell)
\]
only at nonzero differences in \(6\mathbb Z\), with sufficiently large absolute \(C\). At a prime the forbidden residues for distinct centers overlap only if it divides the displayed product for their difference. The local product is therefore bounded by
\[
 C'\frac{F(x_q-x_r)F(x_p-x_q)F(x_p-x_r)}
 {(\log p)^2(\log q)^2(\log r)^2}, \tag{3}
\]
using Mertens on the separate centers. Omitting the at most three pins costs a bounded factor.

Here are level and error details for this variable-cutoff upper sieve. Take standard Selberg square weights supported on squarefree \(d\le D=X^{1/20}\); the summed moduli are \(\le D^2=X^{1/10}\). If \(g(\ell)=\nu(\ell)/\ell\) is the active forbidden proportion, then \(0\le\nu(\ell)\le6\). Put \(h_0(\ell)=g(\ell)/(1-g(\ell))\). The Selberg main denominator is \(G(D)=\sum_{d\le D}\mu^2(d)h_0(d)\), with squarefree multiplicative extension over the active primes. The full untruncated sum is \(\prod(1-g(\ell))^{-1}\). Under the normalized untruncated weights the expected \(\log d\) is \(\sum g(\ell)\log\ell\le(6+o(1))c_0\log w\). This is below \(\frac12\log D\); Markov hence keeps at least half of the full sum in \(G(D)\). The standard minimizing coefficient formula gives \(|\lambda_d|\le\prod_{\ell\mid d}(1-g(\ell))^{-1}\ll(1+L)^6\). Each CRT rounding costs \(\le6^{\omega([d,e])}\). Thus the aggregate absolute rounding per pinned progression is \(\ll D^2(1+L)^{22}\), by \(6^{\omega(d)}\le\tau_6(d)\) and the elementary divisor sum. It is absorbed even into \(X/(pqr L^6)\). This gives the upper bound \(O(X/(pqr))\) times (3), with no uncontrolled subexponential factor.

To sum the three \(F\)'s, first fix \(q,r\) and split each residue class modulo 6. The variable \(p\) occurs with coefficient 1 in \(d(p)+t\) and \(d(p)+t+d(q)-h-d(r)\), and not in \(d(q)-h-d(r)\). Average it first. Then for fixed \(q\) average the remaining factor in \(r\). Only nonzero products are kept. The uniform prime mean used here is the pinned branch's `research/twin-prime-paired-congruences/audit.md`, §1. For clarity, if \(P(s)\) is a product of a fixed number of shifts \(s+a_j\) of polynomial height, then on each dyadic \([U,2U]\), \(U\ge B/2\), the mean of \(\prod_{\ell\mid P(s)}(1+C'/\ell)\) over primes with \(P(s)\ne0\) is \(O(1)\) (the unnormalized sum is \(O(U/\log U)\)). The primes \(>L\) dividing \(P(s)\ne0\) have total reciprocal mass \(O(1/\log L)\). For primes \(\le L\) expand the product. For each \(s\) the expected \(\log d\) under its normalized squarefree divisor weights is \(O(\log L)=o(\log U)\); hence the full sum is at most twice the sum up to \(\sqrt U\). Modulo each such squarefree \(d\) there are at most \((\deg P)^{\omega(d)}\) root classes. Nonprimitive ones contain no primes in the interval, and Brun–Titchmarsh bounds the others by \(O(U/(\phi(d)\log U))\) per class. The resulting sum of \((C'\deg P)^{\omega(d)}/(d\phi(d))\) converges. A bounded product of powers of \(F\) fits by increasing \(C'\). This proof works for shifts as large as \(O(X)\), independently of \(t,h\). Finally each harmonic sum with the extra \((\log p)^{-2}\) costs \(O((\log B)^{-2})\), by dyadic summation. The number of distinct-prime triples on the slab is thus \(O(X/(\log B)^6)\) per offset pair.

## Re-firing and the full upper endpoint

At two sites firing the same prime, their difference is congruent to \(0,2,-2\) modulo it. If \(q=r\), the difference of their sources is \(\pm h\): equality of the sources is excluded, and a nonzero multiple of 6 with \(|h|+2<B\) cannot have this property. If \(p=q\), applying the same condition to \(x_p-x_q=d(p)+t\) would make \(p\) divide one of \(t-e(p)+\sigma\), \(\sigma=0,2,-2\). These integers are odd, nonzero and of magnitude \(<B\).
 
If \(p=r\), the repeated displacement **cancels between the two arms**: \(x_p-x_r=d(q)+t-h=:A\). This is independent of \(p\), nonzero by source distinctness and a multiple of 6. Each of \(A,A-2,A+2\) is nonzero, of size \(O(X)\). For fixed \(q,t,h\), the sum of \(1/p\) over the candidate repeated primes \(p\ge B\) is at most \(C L/(B\log B)\) by the product of these three integers. Two distinct pins \(p,q\) suffice for the crude upper bound \(O(X/(pq)+1)=O(X/(pq))\) after fixing signs, since \(pq\ll X^{1/2+\kappa}\). Dropping all roughness and summing \(1/q\le O(L)\) in total gives \(O(X L^2/B)\) per offset pair. This covers every allowed equality without treating repeated labels as independent.

For the high-final-pair part, when \(\max(q,r)\ge X^\kappa\) and \(\min(q,r)\ge B\), the count is
\[
 O\big(X/(L^2(\log B)^2)\big) \tag{4}
\]
per fixed \(h\), *without* enumerating \(p,t\). If \(\min(q,r)\le X^{1/4}\) then \(qr\ll X^{3/4}\). The same sieve just proved with two centers and two pins has ample room (progression length \(\gg X^{1/4}\)); average its one singular factor as above. One weighted prime sum costs \(O(L^{-2})\) because one prime is at least \(X^\kappa\), the other \(O((\log B)^{-2})\). Equal labels are impossible as before. If both primes exceed \(X^{1/4}\), use precisely the already proved two-large-label subcase of `research/twin-prime-sparse-gate-transfer/arrivals.md`, Theorem C, §§2–4, which is \(O(X/L^4)\) for fixed \(|h|\le L^2\). This is the only short-progression result imported. We do not extrapolate its stated all-label threshold down to \(B\).

There are \(O((1+S)^2)\) offset pairs for the triple part but only \(O(1+S)\) offsets in (4). Each counted physical configuration with sites in \(I\) can occur on \(O(w)\) of the \(\asymp X\) cuts. Flag at most two physical symbols per witness; linearity and Markov with a sufficiently large fixed multiplier on the positive-proportion good cuts give (1). The screen is uniform in path choices even though the marked exits need not be uniformly distributed.

**Limit.** A contact with only short-label entries, a long gap since the penultimate moderate fire on both arms, or no such preceding fire is not addressed. No bound on the total surviving packet toll or on all moderate arrivals follows. All upper estimates are on paper, not Lean kernel results.
